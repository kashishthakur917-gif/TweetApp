"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Mail, Phone, CheckCircle2 } from "lucide-react"
import { languages, type Language } from "@/lib/translations"
import { useLanguage } from "@/contexts/language-context"
import { LanguageOtpModal } from "./language-otp-modal"
import { cn } from "@/lib/utils"

export function LanguageSelector() {
  const { language, t, setPendingLanguage, confirmLanguageChange } = useLanguage()
  const [showOtpModal, setShowOtpModal] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null)

  const handleLanguageSelect = (langCode: Language) => {
    if (langCode === language) return // Already selected

    setSelectedLanguage(langCode)
    setPendingLanguage(langCode)
    setShowOtpModal(true)
  }

  const handleVerified = () => {
    confirmLanguageChange()
    setSelectedLanguage(null)
  }

  const currentLanguage = languages.find((l) => l.code === language)

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" />
            {t("language.title")}
          </CardTitle>
          <CardDescription>{t("language.select")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Current Language Display */}
          <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
            <p className="text-sm font-medium text-muted-foreground mb-1">{t("language.current")}</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentLanguage?.flag}</span>
              <span className="font-semibold">{currentLanguage?.nativeName}</span>
              <Badge variant="secondary" className="ml-auto">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Active
              </Badge>
            </div>
          </div>

          {/* Language Grid */}
          <div className="grid grid-cols-2 gap-3">
            {languages.map((lang) => {
              const isActive = lang.code === language
              const isFrench = lang.code === "fr"

              return (
                <Button
                  key={lang.code}
                  variant={isActive ? "default" : "outline"}
                  className={cn(
                    "h-auto py-3 px-4 flex flex-col items-start gap-1 relative",
                    isActive && "ring-2 ring-primary ring-offset-2",
                  )}
                  onClick={() => handleLanguageSelect(lang.code)}
                  disabled={isActive}
                >
                  <div className="flex items-center gap-2 w-full">
                    <span className="text-xl">{lang.flag}</span>
                    <div className="text-left">
                      <p className="font-medium">{lang.nativeName}</p>
                      <p className="text-xs text-muted-foreground">{lang.name}</p>
                    </div>
                  </div>
                  {!isActive && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      {isFrench ? (
                        <>
                          <Mail className="h-3 w-3" />
                          <span>Email OTP</span>
                        </>
                      ) : (
                        <>
                          <Phone className="h-3 w-3" />
                          <span>Phone OTP</span>
                        </>
                      )}
                    </div>
                  )}
                  {isActive && <CheckCircle2 className="absolute top-2 right-2 h-4 w-4" />}
                </Button>
              )
            })}
          </div>

          {/* Verification Info */}
          <div className="bg-muted rounded-lg p-4">
            <h4 className="font-medium mb-2">{t("language.verificationRequired")}</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <span>French - Email verification required</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-green-500" />
                <span>All other languages - Phone verification required</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {selectedLanguage && (
        <LanguageOtpModal
          open={showOtpModal}
          onOpenChange={setShowOtpModal}
          targetLanguage={selectedLanguage}
          onVerified={handleVerified}
        />
      )}
    </>
  )
}
