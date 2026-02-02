export type Language = "en" | "es" | "hi" | "pt" | "zh" | "fr"

export interface LanguageInfo {
  code: Language
  name: string
  nativeName: string
  flag: string
  verificationMethod: "email" | "phone"
}

export const languages: LanguageInfo[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", verificationMethod: "phone" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", verificationMethod: "phone" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳", verificationMethod: "phone" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇧🇷", verificationMethod: "phone" },
  { code: "zh", name: "Chinese", nativeName: "中文", flag: "🇨🇳", verificationMethod: "phone" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", verificationMethod: "email" },
]

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.profile": "Profile",
    "nav.pricing": "Plans & Pricing",
    "nav.forgotPassword": "Forgot Password",
    "nav.settings": "Settings",
    "nav.login": "Login",

    // Common
    "common.submit": "Submit",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.back": "Back",
    "common.next": "Next",
    "common.loading": "Loading...",
    "common.success": "Success",
    "common.error": "Error",
    "common.verify": "Verify",
    "common.resend": "Resend",

    // Tweet Feed
    "tweet.placeholder": "What's happening?",
    "tweet.post": "Post",
    "tweet.like": "Like",
    "tweet.comment": "Comment",
    "tweet.share": "Share",
    "tweet.audioTweet": "Audio Tweet",
    "tweet.record": "Record",
    "tweet.upload": "Upload",
    "tweet.limitReached": "Tweet limit reached",
    "tweet.upgradePrompt": "Upgrade your plan to post more tweets",

    // Profile
    "profile.title": "Your Profile",
    "profile.notificationSettings": "Notification Settings",
    "profile.notificationDesc": "Manage how you receive notifications for tweets",
    "profile.keywordNotifications": "Keyword Notifications",
    "profile.keywordDesc": 'Receive browser notifications for tweets containing "cricket" or "science"',
    "profile.browserPermission": "Browser Permission",
    "profile.permissionAllowed": "Your browser allows notifications from this site.",
    "profile.permissionBlocked": "Notifications are blocked. Enable them in browser settings.",
    "profile.permissionNotSet": "Permission will be requested when you enable notifications.",
    "profile.trackedKeywords": "Tracked Keywords",
    "profile.howItWorks": "How it works",

    // Language
    "language.title": "Language Settings",
    "language.select": "Select Language",
    "language.current": "Current Language",
    "language.verifyToSwitch": "Verify to switch language",
    "language.otpSentEmail": "OTP sent to your email",
    "language.otpSentPhone": "OTP sent to your phone",
    "language.verificationRequired": "Verification Required",
    "language.frenchEmailVerify": "French requires email verification",
    "language.phoneVerify": "Phone verification required",
    "language.switchSuccess": "Language changed successfully",

    // Pricing
    "pricing.title": "Choose Your Plan",
    "pricing.subtitle": "Select the plan that best fits your needs",
    "pricing.free": "Free",
    "pricing.bronze": "Bronze",
    "pricing.silver": "Silver",
    "pricing.gold": "Gold",
    "pricing.perMonth": "/month",
    "pricing.tweets": "tweets",
    "pricing.unlimited": "Unlimited",
    "pricing.currentPlan": "Current Plan",
    "pricing.upgrade": "Upgrade",
    "pricing.paymentWindow": "Payment window: 10:00 AM - 11:00 AM IST",

    // Forgot Password
    "forgotPassword.title": "Forgot Password",
    "forgotPassword.subtitle": "Reset your password using email or phone",
    "forgotPassword.email": "Email",
    "forgotPassword.phone": "Phone",
    "forgotPassword.emailPlaceholder": "Enter your email address",
    "forgotPassword.phonePlaceholder": "Enter your phone number",
    "forgotPassword.resetPassword": "Reset Password",
    "forgotPassword.newPassword": "Your New Password",
    "forgotPassword.copyPassword": "Copy Password",
    "forgotPassword.oncePerDay": "You can use this option only one time per day.",
    "forgotPassword.generateNew": "Generate New Password",

    // OTP
    "otp.title": "Enter Verification Code",
    "otp.sentTo": "We've sent a 6-digit code to",
    "otp.demoCode": "Demo OTP",
    "otp.invalid": "Invalid OTP. Please try again.",
    "otp.resendPrompt": "Didn't receive the code? Resend",
    "otp.verifying": "Verifying...",
    "otp.sending": "Sending OTP...",
    "otp.sendOtp": "Send OTP",

    // Audio
    "audio.verifyEmail": "Verify Your Email",
    "audio.verifyDesc": "Enter your email address to receive a one-time password for audio tweet verification.",
    "audio.timeRestriction": "Audio uploads allowed only between 2:00 PM - 7:00 PM IST",
    "audio.maxDuration": "Maximum duration: 5 minutes",
    "audio.maxSize": "Maximum size: 100 MB",
  },

  es: {
    // Navigation
    "nav.home": "Inicio",
    "nav.profile": "Perfil",
    "nav.pricing": "Planes y Precios",
    "nav.forgotPassword": "Olvidé mi Contraseña",
    "nav.settings": "Configuración",
    "nav.login": "Iniciar Sesión",

    // Common
    "common.submit": "Enviar",
    "common.cancel": "Cancelar",
    "common.save": "Guardar",
    "common.back": "Atrás",
    "common.next": "Siguiente",
    "common.loading": "Cargando...",
    "common.success": "Éxito",
    "common.error": "Error",
    "common.verify": "Verificar",
    "common.resend": "Reenviar",

    // Tweet Feed
    "tweet.placeholder": "¿Qué está pasando?",
    "tweet.post": "Publicar",
    "tweet.like": "Me gusta",
    "tweet.comment": "Comentar",
    "tweet.share": "Compartir",
    "tweet.audioTweet": "Tweet de Audio",
    "tweet.record": "Grabar",
    "tweet.upload": "Subir",
    "tweet.limitReached": "Límite de tweets alcanzado",
    "tweet.upgradePrompt": "Actualiza tu plan para publicar más tweets",

    // Profile
    "profile.title": "Tu Perfil",
    "profile.notificationSettings": "Configuración de Notificaciones",
    "profile.notificationDesc": "Administra cómo recibes notificaciones de tweets",
    "profile.keywordNotifications": "Notificaciones por Palabras Clave",
    "profile.keywordDesc": 'Recibe notificaciones del navegador para tweets que contengan "cricket" o "science"',
    "profile.browserPermission": "Permiso del Navegador",
    "profile.permissionAllowed": "Tu navegador permite notificaciones de este sitio.",
    "profile.permissionBlocked": "Las notificaciones están bloqueadas. Habilítalas en la configuración del navegador.",
    "profile.permissionNotSet": "Se solicitará permiso cuando habilites las notificaciones.",
    "profile.trackedKeywords": "Palabras Clave Rastreadas",
    "profile.howItWorks": "Cómo funciona",

    // Language
    "language.title": "Configuración de Idioma",
    "language.select": "Seleccionar Idioma",
    "language.current": "Idioma Actual",
    "language.verifyToSwitch": "Verifica para cambiar el idioma",
    "language.otpSentEmail": "OTP enviado a tu correo",
    "language.otpSentPhone": "OTP enviado a tu teléfono",
    "language.verificationRequired": "Verificación Requerida",
    "language.frenchEmailVerify": "Francés requiere verificación por correo",
    "language.phoneVerify": "Se requiere verificación por teléfono",
    "language.switchSuccess": "Idioma cambiado exitosamente",

    // Pricing
    "pricing.title": "Elige Tu Plan",
    "pricing.subtitle": "Selecciona el plan que mejor se adapte a tus necesidades",
    "pricing.free": "Gratis",
    "pricing.bronze": "Bronce",
    "pricing.silver": "Plata",
    "pricing.gold": "Oro",
    "pricing.perMonth": "/mes",
    "pricing.tweets": "tweets",
    "pricing.unlimited": "Ilimitados",
    "pricing.currentPlan": "Plan Actual",
    "pricing.upgrade": "Mejorar",
    "pricing.paymentWindow": "Ventana de pago: 10:00 AM - 11:00 AM IST",

    // Forgot Password
    "forgotPassword.title": "Olvidé mi Contraseña",
    "forgotPassword.subtitle": "Restablece tu contraseña usando correo o teléfono",
    "forgotPassword.email": "Correo",
    "forgotPassword.phone": "Teléfono",
    "forgotPassword.emailPlaceholder": "Ingresa tu correo electrónico",
    "forgotPassword.phonePlaceholder": "Ingresa tu número de teléfono",
    "forgotPassword.resetPassword": "Restablecer Contraseña",
    "forgotPassword.newPassword": "Tu Nueva Contraseña",
    "forgotPassword.copyPassword": "Copiar Contraseña",
    "forgotPassword.oncePerDay": "Solo puedes usar esta opción una vez al día.",
    "forgotPassword.generateNew": "Generar Nueva Contraseña",

    // OTP
    "otp.title": "Ingresa el Código de Verificación",
    "otp.sentTo": "Hemos enviado un código de 6 dígitos a",
    "otp.demoCode": "OTP de Demo",
    "otp.invalid": "OTP inválido. Por favor intenta de nuevo.",
    "otp.resendPrompt": "¿No recibiste el código? Reenviar",
    "otp.verifying": "Verificando...",
    "otp.sending": "Enviando OTP...",
    "otp.sendOtp": "Enviar OTP",

    // Audio
    "audio.verifyEmail": "Verifica Tu Correo",
    "audio.verifyDesc":
      "Ingresa tu correo para recibir una contraseña de un solo uso para verificación de tweets de audio.",
    "audio.timeRestriction": "Subida de audio permitida solo entre 2:00 PM - 7:00 PM IST",
    "audio.maxDuration": "Duración máxima: 5 minutos",
    "audio.maxSize": "Tamaño máximo: 100 MB",
  },

  hi: {
    // Navigation
    "nav.home": "होम",
    "nav.profile": "प्रोफ़ाइल",
    "nav.pricing": "प्लान और मूल्य",
    "nav.forgotPassword": "पासवर्ड भूल गए",
    "nav.settings": "सेटिंग्स",
    "nav.login": "लॉगिन",

    // Common
    "common.submit": "जमा करें",
    "common.cancel": "रद्द करें",
    "common.save": "सेव करें",
    "common.back": "वापस",
    "common.next": "अगला",
    "common.loading": "लोड हो रहा है...",
    "common.success": "सफल",
    "common.error": "त्रुटि",
    "common.verify": "सत्यापित करें",
    "common.resend": "पुनः भेजें",

    // Tweet Feed
    "tweet.placeholder": "क्या हो रहा है?",
    "tweet.post": "पोस्ट करें",
    "tweet.like": "पसंद",
    "tweet.comment": "टिप्पणी",
    "tweet.share": "शेयर",
    "tweet.audioTweet": "ऑडियो ट्वीट",
    "tweet.record": "रिकॉर्ड",
    "tweet.upload": "अपलोड",
    "tweet.limitReached": "ट्वीट सीमा पूरी हुई",
    "tweet.upgradePrompt": "अधिक ट्वीट पोस्ट करने के लिए अपना प्लान अपग्रेड करें",

    // Profile
    "profile.title": "आपकी प्रोफ़ाइल",
    "profile.notificationSettings": "सूचना सेटिंग्स",
    "profile.notificationDesc": "ट्वीट्स के लिए सूचनाएं कैसे प्राप्त करें प्रबंधित करें",
    "profile.keywordNotifications": "कीवर्ड सूचनाएं",
    "profile.keywordDesc": '"cricket" या "science" वाले ट्वीट्स के लिए ब्राउज़र सूचनाएं प्राप्त करें',
    "profile.browserPermission": "ब्राउज़र अनुमति",
    "profile.permissionAllowed": "आपका ब्राउज़र इस साइट से सूचनाओं की अनुमति देता है।",
    "profile.permissionBlocked": "सूचनाएं ब्लॉक हैं। ब्राउज़र सेटिंग्स में सक्षम करें।",
    "profile.permissionNotSet": "जब आप सूचनाएं सक्षम करेंगे तब अनुमति मांगी जाएगी।",
    "profile.trackedKeywords": "ट्रैक किए गए कीवर्ड",
    "profile.howItWorks": "यह कैसे काम करता है",

    // Language
    "language.title": "भाषा सेटिंग्स",
    "language.select": "भाषा चुनें",
    "language.current": "वर्तमान भाषा",
    "language.verifyToSwitch": "भाषा बदलने के लिए सत्यापित करें",
    "language.otpSentEmail": "OTP आपके ईमेल पर भेजा गया",
    "language.otpSentPhone": "OTP आपके फोन पर भेजा गया",
    "language.verificationRequired": "सत्यापन आवश्यक",
    "language.frenchEmailVerify": "फ्रेंच के लिए ईमेल सत्यापन आवश्यक है",
    "language.phoneVerify": "फोन सत्यापन आवश्यक",
    "language.switchSuccess": "भाषा सफलतापूर्वक बदल गई",

    // Pricing
    "pricing.title": "अपना प्लान चुनें",
    "pricing.subtitle": "अपनी आवश्यकताओं के अनुसार सबसे अच्छा प्लान चुनें",
    "pricing.free": "मुफ्त",
    "pricing.bronze": "ब्रॉन्ज",
    "pricing.silver": "सिल्वर",
    "pricing.gold": "गोल्ड",
    "pricing.perMonth": "/माह",
    "pricing.tweets": "ट्वीट्स",
    "pricing.unlimited": "असीमित",
    "pricing.currentPlan": "वर्तमान प्लान",
    "pricing.upgrade": "अपग्रेड",
    "pricing.paymentWindow": "भुगतान विंडो: 10:00 AM - 11:00 AM IST",

    // Forgot Password
    "forgotPassword.title": "पासवर्ड भूल गए",
    "forgotPassword.subtitle": "ईमेल या फोन से अपना पासवर्ड रीसेट करें",
    "forgotPassword.email": "ईमेल",
    "forgotPassword.phone": "फोन",
    "forgotPassword.emailPlaceholder": "अपना ईमेल पता दर्ज करें",
    "forgotPassword.phonePlaceholder": "अपना फोन नंबर दर्ज करें",
    "forgotPassword.resetPassword": "पासवर्ड रीसेट करें",
    "forgotPassword.newPassword": "आपका नया पासवर्ड",
    "forgotPassword.copyPassword": "पासवर्ड कॉपी करें",
    "forgotPassword.oncePerDay": "आप इस विकल्प का उपयोग दिन में केवल एक बार कर सकते हैं।",
    "forgotPassword.generateNew": "नया पासवर्ड जनरेट करें",

    // OTP
    "otp.title": "सत्यापन कोड दर्ज करें",
    "otp.sentTo": "हमने 6 अंकों का कोड भेजा है",
    "otp.demoCode": "डेमो OTP",
    "otp.invalid": "अमान्य OTP। कृपया पुनः प्रयास करें।",
    "otp.resendPrompt": "कोड नहीं मिला? पुनः भेजें",
    "otp.verifying": "सत्यापित हो रहा है...",
    "otp.sending": "OTP भेज रहा है...",
    "otp.sendOtp": "OTP भेजें",

    // Audio
    "audio.verifyEmail": "अपना ईमेल सत्यापित करें",
    "audio.verifyDesc": "ऑडियो ट्वीट सत्यापन के लिए वन-टाइम पासवर्ड प्राप्त करने के लिए अपना ईमेल दर्ज करें।",
    "audio.timeRestriction": "ऑडियो अपलोड केवल 2:00 PM - 7:00 PM IST के बीच अनुमत है",
    "audio.maxDuration": "अधिकतम अवधि: 5 मिनट",
    "audio.maxSize": "अधिकतम आकार: 100 MB",
  },

  pt: {
    // Navigation
    "nav.home": "Início",
    "nav.profile": "Perfil",
    "nav.pricing": "Planos e Preços",
    "nav.forgotPassword": "Esqueci a Senha",
    "nav.settings": "Configurações",
    "nav.login": "Entrar",

    // Common
    "common.submit": "Enviar",
    "common.cancel": "Cancelar",
    "common.save": "Salvar",
    "common.back": "Voltar",
    "common.next": "Próximo",
    "common.loading": "Carregando...",
    "common.success": "Sucesso",
    "common.error": "Erro",
    "common.verify": "Verificar",
    "common.resend": "Reenviar",

    // Tweet Feed
    "tweet.placeholder": "O que está acontecendo?",
    "tweet.post": "Publicar",
    "tweet.like": "Curtir",
    "tweet.comment": "Comentar",
    "tweet.share": "Compartilhar",
    "tweet.audioTweet": "Tweet de Áudio",
    "tweet.record": "Gravar",
    "tweet.upload": "Enviar",
    "tweet.limitReached": "Limite de tweets atingido",
    "tweet.upgradePrompt": "Atualize seu plano para publicar mais tweets",

    // Profile
    "profile.title": "Seu Perfil",
    "profile.notificationSettings": "Configurações de Notificação",
    "profile.notificationDesc": "Gerencie como você recebe notificações de tweets",
    "profile.keywordNotifications": "Notificações por Palavras-chave",
    "profile.keywordDesc": 'Receba notificações do navegador para tweets contendo "cricket" ou "science"',
    "profile.browserPermission": "Permissão do Navegador",
    "profile.permissionAllowed": "Seu navegador permite notificações deste site.",
    "profile.permissionBlocked": "Notificações estão bloqueadas. Habilite nas configurações do navegador.",
    "profile.permissionNotSet": "A permissão será solicitada quando você habilitar as notificações.",
    "profile.trackedKeywords": "Palavras-chave Rastreadas",
    "profile.howItWorks": "Como funciona",

    // Language
    "language.title": "Configurações de Idioma",
    "language.select": "Selecionar Idioma",
    "language.current": "Idioma Atual",
    "language.verifyToSwitch": "Verifique para mudar o idioma",
    "language.otpSentEmail": "OTP enviado para seu e-mail",
    "language.otpSentPhone": "OTP enviado para seu telefone",
    "language.verificationRequired": "Verificação Necessária",
    "language.frenchEmailVerify": "Francês requer verificação por e-mail",
    "language.phoneVerify": "Verificação por telefone necessária",
    "language.switchSuccess": "Idioma alterado com sucesso",

    // Pricing
    "pricing.title": "Escolha Seu Plano",
    "pricing.subtitle": "Selecione o plano que melhor atende às suas necessidades",
    "pricing.free": "Grátis",
    "pricing.bronze": "Bronze",
    "pricing.silver": "Prata",
    "pricing.gold": "Ouro",
    "pricing.perMonth": "/mês",
    "pricing.tweets": "tweets",
    "pricing.unlimited": "Ilimitado",
    "pricing.currentPlan": "Plano Atual",
    "pricing.upgrade": "Atualizar",
    "pricing.paymentWindow": "Janela de pagamento: 10:00 AM - 11:00 AM IST",

    // Forgot Password
    "forgotPassword.title": "Esqueci a Senha",
    "forgotPassword.subtitle": "Redefina sua senha usando e-mail ou telefone",
    "forgotPassword.email": "E-mail",
    "forgotPassword.phone": "Telefone",
    "forgotPassword.emailPlaceholder": "Digite seu endereço de e-mail",
    "forgotPassword.phonePlaceholder": "Digite seu número de telefone",
    "forgotPassword.resetPassword": "Redefinir Senha",
    "forgotPassword.newPassword": "Sua Nova Senha",
    "forgotPassword.copyPassword": "Copiar Senha",
    "forgotPassword.oncePerDay": "Você pode usar esta opção apenas uma vez por dia.",
    "forgotPassword.generateNew": "Gerar Nova Senha",

    // OTP
    "otp.title": "Digite o Código de Verificação",
    "otp.sentTo": "Enviamos um código de 6 dígitos para",
    "otp.demoCode": "OTP de Demo",
    "otp.invalid": "OTP inválido. Por favor, tente novamente.",
    "otp.resendPrompt": "Não recebeu o código? Reenviar",
    "otp.verifying": "Verificando...",
    "otp.sending": "Enviando OTP...",
    "otp.sendOtp": "Enviar OTP",

    // Audio
    "audio.verifyEmail": "Verifique Seu E-mail",
    "audio.verifyDesc": "Digite seu e-mail para receber uma senha única para verificação de tweet de áudio.",
    "audio.timeRestriction": "Upload de áudio permitido apenas entre 14:00 - 19:00 IST",
    "audio.maxDuration": "Duração máxima: 5 minutos",
    "audio.maxSize": "Tamanho máximo: 100 MB",
  },

  zh: {
    // Navigation
    "nav.home": "首页",
    "nav.profile": "个人资料",
    "nav.pricing": "计划和定价",
    "nav.forgotPassword": "忘记密码",
    "nav.settings": "设置",
    "nav.login": "登录",

    // Common
    "common.submit": "提交",
    "common.cancel": "取消",
    "common.save": "保存",
    "common.back": "返回",
    "common.next": "下一步",
    "common.loading": "加载中...",
    "common.success": "成功",
    "common.error": "错误",
    "common.verify": "验证",
    "common.resend": "重新发送",

    // Tweet Feed
    "tweet.placeholder": "有什么新鲜事？",
    "tweet.post": "发布",
    "tweet.like": "喜欢",
    "tweet.comment": "评论",
    "tweet.share": "分享",
    "tweet.audioTweet": "音频推文",
    "tweet.record": "录制",
    "tweet.upload": "上传",
    "tweet.limitReached": "推文限制已达到",
    "tweet.upgradePrompt": "升级您的计划以发布更多推文",

    // Profile
    "profile.title": "您的个人资料",
    "profile.notificationSettings": "通知设置",
    "profile.notificationDesc": "管理您如何接收推文通知",
    "profile.keywordNotifications": "关键词通知",
    "profile.keywordDesc": '接收包含"cricket"或"science"的推文的浏览器通知',
    "profile.browserPermission": "浏览器权限",
    "profile.permissionAllowed": "您的浏览器允许来自此网站的通知。",
    "profile.permissionBlocked": "通知已被阻止。请在浏览器设置中启用。",
    "profile.permissionNotSet": "启用通知时将请求权限。",
    "profile.trackedKeywords": "跟踪的关键词",
    "profile.howItWorks": "工作原理",

    // Language
    "language.title": "语言设置",
    "language.select": "选择语言",
    "language.current": "当前语言",
    "language.verifyToSwitch": "验证以切换语言",
    "language.otpSentEmail": "OTP已发送到您的邮箱",
    "language.otpSentPhone": "OTP已发送到您的手机",
    "language.verificationRequired": "需要验证",
    "language.frenchEmailVerify": "法语需要电子邮件验证",
    "language.phoneVerify": "需要手机验证",
    "language.switchSuccess": "语言更改成功",

    // Pricing
    "pricing.title": "选择您的计划",
    "pricing.subtitle": "选择最适合您需求的计划",
    "pricing.free": "免费",
    "pricing.bronze": "青铜",
    "pricing.silver": "白银",
    "pricing.gold": "黄金",
    "pricing.perMonth": "/月",
    "pricing.tweets": "推文",
    "pricing.unlimited": "无限",
    "pricing.currentPlan": "当前计划",
    "pricing.upgrade": "升级",
    "pricing.paymentWindow": "支付窗口：IST 10:00 AM - 11:00 AM",

    // Forgot Password
    "forgotPassword.title": "忘记密码",
    "forgotPassword.subtitle": "使用电子邮件或电话重置密码",
    "forgotPassword.email": "电子邮件",
    "forgotPassword.phone": "电话",
    "forgotPassword.emailPlaceholder": "输入您的电子邮件地址",
    "forgotPassword.phonePlaceholder": "输入您的电话号码",
    "forgotPassword.resetPassword": "重置密码",
    "forgotPassword.newPassword": "您的新密码",
    "forgotPassword.copyPassword": "复制密码",
    "forgotPassword.oncePerDay": "此选项每天只能使用一次。",
    "forgotPassword.generateNew": "生成新密码",

    // OTP
    "otp.title": "输入验证码",
    "otp.sentTo": "我们已向以下地址发送了6位数代码",
    "otp.demoCode": "演示OTP",
    "otp.invalid": "无效的OTP。请重试。",
    "otp.resendPrompt": "没有收到代码？重新发送",
    "otp.verifying": "验证中...",
    "otp.sending": "发送OTP中...",
    "otp.sendOtp": "发送OTP",

    // Audio
    "audio.verifyEmail": "验证您的邮箱",
    "audio.verifyDesc": "输入您的电子邮件以接收音频推文验证的一次性密码。",
    "audio.timeRestriction": "音频上传仅在IST 14:00 - 19:00之间允许",
    "audio.maxDuration": "最大时长：5分钟",
    "audio.maxSize": "最大大小：100 MB",
  },

  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.profile": "Profil",
    "nav.pricing": "Plans et Tarifs",
    "nav.forgotPassword": "Mot de passe oublié",
    "nav.settings": "Paramètres",
    "nav.login": "Connexion",

    // Common
    "common.submit": "Soumettre",
    "common.cancel": "Annuler",
    "common.save": "Enregistrer",
    "common.back": "Retour",
    "common.next": "Suivant",
    "common.loading": "Chargement...",
    "common.success": "Succès",
    "common.error": "Erreur",
    "common.verify": "Vérifier",
    "common.resend": "Renvoyer",

    // Tweet Feed
    "tweet.placeholder": "Quoi de neuf ?",
    "tweet.post": "Publier",
    "tweet.like": "J'aime",
    "tweet.comment": "Commenter",
    "tweet.share": "Partager",
    "tweet.audioTweet": "Tweet Audio",
    "tweet.record": "Enregistrer",
    "tweet.upload": "Télécharger",
    "tweet.limitReached": "Limite de tweets atteinte",
    "tweet.upgradePrompt": "Mettez à niveau votre plan pour publier plus de tweets",

    // Profile
    "profile.title": "Votre Profil",
    "profile.notificationSettings": "Paramètres de Notification",
    "profile.notificationDesc": "Gérez comment vous recevez les notifications de tweets",
    "profile.keywordNotifications": "Notifications par Mots-clés",
    "profile.keywordDesc": 'Recevez des notifications du navigateur pour les tweets contenant "cricket" ou "science"',
    "profile.browserPermission": "Permission du Navigateur",
    "profile.permissionAllowed": "Votre navigateur autorise les notifications de ce site.",
    "profile.permissionBlocked": "Les notifications sont bloquées. Activez-les dans les paramètres du navigateur.",
    "profile.permissionNotSet": "La permission sera demandée lorsque vous activerez les notifications.",
    "profile.trackedKeywords": "Mots-clés Suivis",
    "profile.howItWorks": "Comment ça marche",

    // Language
    "language.title": "Paramètres de Langue",
    "language.select": "Sélectionner la Langue",
    "language.current": "Langue Actuelle",
    "language.verifyToSwitch": "Vérifiez pour changer de langue",
    "language.otpSentEmail": "OTP envoyé à votre e-mail",
    "language.otpSentPhone": "OTP envoyé à votre téléphone",
    "language.verificationRequired": "Vérification Requise",
    "language.frenchEmailVerify": "Le français nécessite une vérification par e-mail",
    "language.phoneVerify": "Vérification par téléphone requise",
    "language.switchSuccess": "Langue changée avec succès",

    // Pricing
    "pricing.title": "Choisissez Votre Plan",
    "pricing.subtitle": "Sélectionnez le plan qui correspond le mieux à vos besoins",
    "pricing.free": "Gratuit",
    "pricing.bronze": "Bronze",
    "pricing.silver": "Argent",
    "pricing.gold": "Or",
    "pricing.perMonth": "/mois",
    "pricing.tweets": "tweets",
    "pricing.unlimited": "Illimité",
    "pricing.currentPlan": "Plan Actuel",
    "pricing.upgrade": "Mettre à niveau",
    "pricing.paymentWindow": "Fenêtre de paiement : 10h00 - 11h00 IST",

    // Forgot Password
    "forgotPassword.title": "Mot de passe oublié",
    "forgotPassword.subtitle": "Réinitialisez votre mot de passe par e-mail ou téléphone",
    "forgotPassword.email": "E-mail",
    "forgotPassword.phone": "Téléphone",
    "forgotPassword.emailPlaceholder": "Entrez votre adresse e-mail",
    "forgotPassword.phonePlaceholder": "Entrez votre numéro de téléphone",
    "forgotPassword.resetPassword": "Réinitialiser le Mot de Passe",
    "forgotPassword.newPassword": "Votre Nouveau Mot de Passe",
    "forgotPassword.copyPassword": "Copier le Mot de Passe",
    "forgotPassword.oncePerDay": "Vous ne pouvez utiliser cette option qu'une fois par jour.",
    "forgotPassword.generateNew": "Générer un Nouveau Mot de Passe",

    // OTP
    "otp.title": "Entrez le Code de Vérification",
    "otp.sentTo": "Nous avons envoyé un code à 6 chiffres à",
    "otp.demoCode": "OTP de Démo",
    "otp.invalid": "OTP invalide. Veuillez réessayer.",
    "otp.resendPrompt": "Vous n'avez pas reçu le code ? Renvoyer",
    "otp.verifying": "Vérification...",
    "otp.sending": "Envoi de l'OTP...",
    "otp.sendOtp": "Envoyer l'OTP",

    // Audio
    "audio.verifyEmail": "Vérifiez Votre E-mail",
    "audio.verifyDesc":
      "Entrez votre e-mail pour recevoir un mot de passe à usage unique pour la vérification des tweets audio.",
    "audio.timeRestriction": "Téléchargement audio autorisé uniquement entre 14h00 - 19h00 IST",
    "audio.maxDuration": "Durée maximale : 5 minutes",
    "audio.maxSize": "Taille maximale : 100 Mo",
  },
}

export function getTranslation(language: Language, key: string): string {
  return translations[language][key] || translations.en[key] || key
}
