import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AccountAadhaarGenerateOTP = os.postV1AccountAadhaarGenerateOTP.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountAadhaarVerifyOTP = os.postV1AccountAadhaarVerifyOTP.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountBenefits = os.getV1AccountBenefits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountChangePasswdByAadhaar = os.postV1AccountChangePasswdByAadhaar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountChangePasswdByMobile = os.postV1AccountChangePasswdByMobile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountChangePasswdGenerateAadhaarOTP =
  os.getV1AccountChangePasswdGenerateAadhaarOTP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountChangePasswdGenerateMobileOTP =
  os.getV1AccountChangePasswdGenerateMobileOTP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountChangePassword = os.postV1AccountChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountGetCard = os.getV1AccountGetCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountGetPngCard = os.getV1AccountGetPngCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountGetSvgCard = os.getV1AccountGetSvgCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountProfile = os.getV1AccountProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountProfile = os.postV1AccountProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AccountProfile = os.deleteV1AccountProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountQrCode = os.getV1AccountQrCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountToken = os.postV1AccountToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AuthAuthPassword = os.postV1AuthAuthPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AuthAuthWithMobile = os.postV1AuthAuthWithMobile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AuthAuthWithMobileToken = os.postV1AuthAuthWithMobileToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AuthCert = os.getV1AuthCert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AuthConfirmWithAadhaarBio = os.postV1AuthConfirmWithAadhaarBio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AuthConfirmWithAadhaarOtp = os.postV1AuthConfirmWithAadhaarOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AuthConfirmWithDemographics = os.postV1AuthConfirmWithDemographics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AuthConfirmWithMobileOTP = os.postV1AuthConfirmWithMobileOTP.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AuthConfirmWithPassword = os.postV1AuthConfirmWithPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AuthInit = os.postV1AuthInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AuthResendAuthOTP = os.postV1AuthResendAuthOTP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ForgotHealthIdAadhaar = os.postV1ForgotHealthIdAadhaar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ForgotHealthIdAadhaarGenerateOtp =
  os.postV1ForgotHealthIdAadhaarGenerateOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ForgotHealthIdMobile = os.postV1ForgotHealthIdMobile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ForgotHealthIdMobileGenerateOtp =
  os.postV1ForgotHealthIdMobileGenerateOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1HaLgdDistricts = os.getV1HaLgdDistricts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1HaLgdStates = os.getV1HaLgdStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1HaTags = os.getV1HaTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HaTags = os.postV1HaTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1HaTags = os.deleteV1HaTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HealthFacilityAuthenticate = os.postV1HealthFacilityAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HealthFacilityChangePassword = os.postV1HealthFacilityChangePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HealthFacilityCreateHealthIdWithPreVerified =
  os.postV1HealthFacilityCreateHealthIdWithPreVerified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HealthFacilityGeneratePassword = os.postV1HealthFacilityGeneratePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HealthFacilityGenerateOtp = os.postV1HealthFacilityGenerateOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1HealthFacilityGetSvgCard = os.getV1HealthFacilityGetSvgCard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HealthFacilityResetPassword = os.postV1HealthFacilityResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitAadhaarGenerateOtp = os.postV1HidBenefitAadhaarGenerateOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitAadhaarVerifyAadharOtp =
  os.postV1HidBenefitAadhaarVerifyAadharOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HidBenefitAadhaarVerifyBio = os.postV1HidBenefitAadhaarVerifyBio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitCreateHealthIdDemoAuth =
  os.postV1HidBenefitCreateHealthIdDemoAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HidBenefitDelink = os.postV1HidBenefitDelink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HidBenefitLink = os.postV1HidBenefitLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HidBenefitMobileCreateHealthId = os.postV1HidBenefitMobileCreateHealthId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitMobileGenerateOtp = os.postV1HidBenefitMobileGenerateOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitNotifyBenefit = os.postV1HidBenefitNotifyBenefit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitSearchAadhaar = os.postV1HidBenefitSearchAadhaar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitSearchHealthIdNumber = os.postV1HidBenefitSearchHealthIdNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitUpdateMobile = os.postV1HidBenefitUpdateMobile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitUpdateProfile = os.postV1HidBenefitUpdateProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1HidBenefitUpdateStatus = os.postV1HidBenefitUpdateStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp =
  os.postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationAadhaarCreateHealthIdWithPreVerified =
  os.postV1RegistrationAadhaarCreateHealthIdWithPreVerified.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationAadhaarGenerateMobileOTP =
  os.postV1RegistrationAadhaarGenerateMobileOTP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationAadhaarGenerateOtp = os.postV1RegistrationAadhaarGenerateOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RegistrationAadhaarResendAadhaarOtp =
  os.postV1RegistrationAadhaarResendAadhaarOtp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationAadhaarSearchAadhar =
  os.postV1RegistrationAadhaarSearchAadhar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationAadhaarVerifyBio = os.postV1RegistrationAadhaarVerifyBio.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RegistrationAadhaarVerifyMobileOTP =
  os.postV1RegistrationAadhaarVerifyMobileOTP.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationAadhaarVerifyOTP = os.postV1RegistrationAadhaarVerifyOTP.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RegistrationMobileCreateHealthId =
  os.postV1RegistrationMobileCreateHealthId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RegistrationMobileGenerateOtp = os.postV1RegistrationMobileGenerateOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RegistrationMobileResendOtp = os.postV1RegistrationMobileResendOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RegistrationMobileVerifyOtp = os.postV1RegistrationMobileVerifyOtp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SearchExistsByHealthId = os.postV1SearchExistsByHealthId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SearchSearchByHealthId = os.postV1SearchSearchByHealthId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SearchSearchByMobile = os.postV1SearchSearchByMobile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
