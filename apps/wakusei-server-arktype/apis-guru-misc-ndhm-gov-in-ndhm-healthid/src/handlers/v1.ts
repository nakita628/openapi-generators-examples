import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AadharNumberRequestPayloadSchema,
  AadharOtpGenerateRequestPayLoadSchema,
  AuthAccountAadhaarBioRequestSchema,
  AuthAccountAadhaarOTPRequestSchema,
  AuthAccountMobileOTPRequestSchema,
  AuthAccountWithDemographicsRequestSchema,
  AuthInitRequestSchema,
  AuthMobileOTPRequestSchema,
  AuthWithMobileTxnAndUserDataSchema,
  AuthWithPasswordRequestSchema,
  CreateAccountByVerifiedMobileRequestSchema,
  CreateAccountWithAadhaarOtpSchema,
  CreateAccountWithPreVerifiedAadhaarSchema,
  CreateHIdDemoAuthRequestSchema,
  CreateHealthIdOptRequestSchema,
  CreateHidBiometricRequestSchema,
  CreateHidMobileRequestSchema,
  CreateHidNotifyBenefitRequestSchema,
  GenerateMobileOTPForTxnRequestSchema,
  GenerateMobileOTPRequestSchema,
  HealthFacilityAuthenticationRequestSchema,
  HealthFacilityChangedPasswordRequestSchema,
  HealthFacilityPasswordRequestSchema,
  HidBenefitDelinkRequestPayloadSchema,
  HidBenefitLinkedRequestPayloadSchema,
  HidBenefitNameSearchRequestSchema,
  HidChangePasswordRequestPayloadSchema,
  HidOtpRequestPaylaodSchema,
  HidStatusRequestPayloadSchema,
  HidUpdateAccountRequestSchema,
  HidUpdateMobiletRequestSchema,
  JwtRequestSchema,
  ResendOTPRequestSchema,
  RetriveHealthIdMobilePayLoadSchema,
  SearchByHealthIdRequestSchema,
  SearchByMobileRequestSchema,
  TagRequestSchema,
  UpdateAccountRequestSchema,
  ValidateTokenRequestSchema,
  VerifyAadhaarOtpSchema,
  VerifyAadhaarWithBioSchema,
  VerifyMobileRequestSchema,
} from '../components'

export const postV1AccountAadhaarGenerateOTP = os
  .route({
    method: 'POST',
    path: '/v1/account/aadhaar/generateOTP',
    tags: ['Profile'],
    summary: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
    description: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountAadhaarVerifyOTP = os
  .route({
    method: 'POST',
    path: '/v1/account/aadhaar/verifyOTP',
    tags: ['Profile'],
    summary: 'Verify Aadhaar OTP to complete KYC/re-KYC verification.',
    description: 'Verify Aadhaar OTP to complete KYC/re-KYC verification',
  })
  .input(VerifyAadhaarOtpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountBenefits = os
  .route({
    method: 'GET',
    path: '/v1/account/benefits',
    tags: ['Profile'],
    summary: 'Get List of Benefits associated with HealthID.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountChangePasswdByAadhaar = os
  .route({
    method: 'POST',
    path: '/v1/account/change/passwd/byAadhaar',
    tags: ['Profile'],
    summary: 'Change password via Aadhar for heath id.',
    description: 'Change password via Aadhar for heath id.',
  })
  .input(HidOtpRequestPaylaodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountChangePasswdByMobile = os
  .route({
    method: 'POST',
    path: '/v1/account/change/passwd/byMobile',
    tags: ['Profile'],
    summary: 'Change password via mobile for heath id.',
    description: 'Change password via mobile for heath id.',
  })
  .input(HidOtpRequestPaylaodSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountChangePasswdGenerateAadhaarOTP = os
  .route({
    method: 'GET',
    path: '/v1/account/change/passwd/generateAadhaarOTP',
    tags: ['Profile'],
    summary: 'Generate Aadhaar OTP on registrered mobile number.',
    description: 'Generate Aadhaar OTP on registrered mobile number.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountChangePasswdGenerateMobileOTP = os
  .route({
    method: 'GET',
    path: '/v1/account/change/passwd/generateMobileOTP',
    tags: ['Profile'],
    summary: 'Generate Mobile OTP to start registration.',
    description: 'Generate Mobile OTP to start registration.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountChangePassword = os
  .route({
    method: 'POST',
    path: '/v1/account/change/password',
    tags: ['Profile'],
    summary: 'Change password via password for heath id.',
    description: 'Change password via password for heath id.',
  })
  .input(HidChangePasswordRequestPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountGetCard = os
  .route({
    method: 'GET',
    path: '/v1/account/getCard',
    tags: ['Profile'],
    summary: 'Generate Health ID card in PDF format',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountGetPngCard = os
  .route({
    method: 'GET',
    path: '/v1/account/getPngCard',
    tags: ['Profile'],
    summary: 'Generate Health ID card PNG',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountGetSvgCard = os
  .route({
    method: 'GET',
    path: '/v1/account/getSvgCard',
    tags: ['Profile'],
    summary: 'Generate Health ID card SVG',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountProfile = os
  .route({
    method: 'GET',
    path: '/v1/account/profile',
    tags: ['Profile'],
    summary: 'Get account information.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountProfile = os
  .route({
    method: 'POST',
    path: '/v1/account/profile',
    tags: ['Profile'],
    summary: 'Update account information',
  })
  .input(UpdateAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountProfile = os
  .route({
    method: 'DELETE',
    path: '/v1/account/profile',
    tags: ['Profile'],
    summary: 'Delete account',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountQrCode = os
  .route({
    method: 'GET',
    path: '/v1/account/qrCode',
    tags: ['Profile'],
    summary: 'Get Quick Response code in PNG format for this account.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountToken = os
  .route({
    method: 'POST',
    path: '/v1/account/token',
    tags: ['Profile'],
    summary: 'Validate auth token',
  })
  .input(ValidateTokenRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthAuthPassword = os
  .route({
    method: 'POST',
    path: '/v1/auth/authPassword',
    tags: ['Authentication'],
    summary: 'Authenticate using Health ID number / Health ID and password',
  })
  .input(JwtRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthAuthWithMobile = os
  .route({
    method: 'POST',
    path: '/v1/auth/authWithMobile',
    tags: ['Authentication'],
    summary: 'Authenticate request to generate Mobile OTP using Health ID number / Health ID',
  })
  .input(AuthMobileOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthAuthWithMobileToken = os
  .route({
    method: 'POST',
    path: '/v1/auth/authWithMobileToken',
    tags: ['Authentication'],
    summary: 'Authenticate using verified Mobile Number and user data',
  })
  .input(AuthWithMobileTxnAndUserDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AuthCert = os
  .route({
    method: 'GET',
    path: '/v1/auth/cert',
    tags: ['Authentication'],
    summary: 'Auth token public key.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthConfirmWithAadhaarBio = os
  .route({
    method: 'POST',
    path: '/v1/auth/confirmWithAadhaarBio',
    tags: ['Authentication'],
    summary: 'Authentication with Aadhaar Biometric based auth transaction.',
  })
  .input(AuthAccountAadhaarBioRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthConfirmWithAadhaarOtp = os
  .route({
    method: 'POST',
    path: '/v1/auth/confirmWithAadhaarOtp',
    tags: ['Authentication'],
    summary: 'Authentication with Aadhaar OTP based auth transaction.',
  })
  .input(AuthAccountAadhaarOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthConfirmWithDemographics = os
  .route({
    method: 'POST',
    path: '/v1/auth/confirmWithDemographics',
    tags: ['Authentication'],
    summary: 'Authenticate using demographic data of user.',
  })
  .input(AuthAccountWithDemographicsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthConfirmWithMobileOTP = os
  .route({
    method: 'POST',
    path: '/v1/auth/confirmWithMobileOTP',
    tags: ['Authentication'],
    summary: 'Authentication with Mobile OTP based auth transaction.',
  })
  .input(AuthAccountMobileOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthConfirmWithPassword = os
  .route({
    method: 'POST',
    path: '/v1/auth/confirmWithPassword',
    tags: ['Authentication'],
    summary: 'Authentication with PASSWORD based auth transaction.',
  })
  .input(AuthWithPasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthInit = os
  .route({
    method: 'POST',
    path: '/v1/auth/init',
    tags: ['Authentication'],
    summary: 'Initiate authentication process for given Health ID',
  })
  .input(AuthInitRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AuthResendAuthOTP = os
  .route({
    method: 'POST',
    path: '/v1/auth/resendAuthOTP',
    tags: ['Authentication'],
    summary: 'Resend Aadhaar/Mobile OTP for Authentication Transaction.',
  })
  .input(ResendOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ForgotHealthIdAadhaar = os
  .route({
    method: 'POST',
    path: '/v1/forgot/healthId/aadhaar',
    tags: ['Forgot health id/number'],
    summary: 'Verify aadhar OTP sent as part of forgetHealth id.',
    description: 'Verify aadhar OTP sent as part of forgetHealth id.',
  })
  .input(AuthAccountAadhaarOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ForgotHealthIdAadhaarGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/forgot/healthId/aadhaar/generateOtp',
    tags: ['Forgot health id/number'],
    summary: 'Generate Aadhaar OTP on registrered mobile number',
    description: 'Generate Aadhaar OTP on registrered mobile number',
  })
  .input(AadharOtpGenerateRequestPayLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ForgotHealthIdMobile = os
  .route({
    method: 'POST',
    path: '/v1/forgot/healthId/mobile',
    tags: ['Forgot health id/number'],
    summary: 'Verify Mobile OTP sent as  part of forgetHealth id.',
    description: 'Verify Mobile OTP sent as  part of forgetHealth id.',
  })
  .input(RetriveHealthIdMobilePayLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ForgotHealthIdMobileGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/forgot/healthId/mobile/generateOtp',
    tags: ['Forgot health id/number'],
    summary: 'Generate Mobile OTP to start registration',
    description: 'Generate Mobile OTP to start registration transaction.',
  })
  .input(GenerateMobileOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HaLgdDistricts = os
  .route({
    method: 'GET',
    path: '/v1/ha/lgd/districts',
    tags: ['Utility'],
    summary: 'Get a list of districts in a given  State as per LGD.',
  })
  .input(type({ stateCode: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HaLgdStates = os
  .route({
    method: 'GET',
    path: '/v1/ha/lgd/states',
    tags: ['Utility'],
    summary: 'Get a list of states as per LGD.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HaTags = os
  .route({
    method: 'GET',
    path: '/v1/ha/tags',
    tags: ['Tags'],
    summary: 'Get list of Tags against HealthID.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HaTags = os
  .route({
    method: 'POST',
    path: '/v1/ha/tags',
    tags: ['Tags'],
    summary: 'Add tag against HealthId.',
  })
  .input(TagRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1HaTags = os
  .route({
    method: 'DELETE',
    path: '/v1/ha/tags',
    tags: ['Tags'],
    summary: 'Delete tag against HealthId.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HealthFacilityAuthenticate = os
  .route({
    method: 'POST',
    path: '/v1/health/facility/authenticate',
    tags: ['Health Facility'],
    summary: 'Generate token for heath facility id.',
    description: 'Generate token for heath facility id.',
  })
  .input(HealthFacilityAuthenticationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HealthFacilityChangePassword = os
  .route({
    method: 'POST',
    path: '/v1/health/facility/change/password',
    tags: ['Health Facility'],
    summary: 'Change password for heath facility id.',
    description: 'Change password for heath facility id.',
  })
  .input(HealthFacilityChangedPasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HealthFacilityCreateHealthIdWithPreVerified = os
  .route({
    method: 'POST',
    path: '/v1/health/facility/createHealthIdWithPreVerified',
    tags: ['Health Facility'],
    summary: 'Generate Health ID card SVG',
  })
  .input(CreateAccountWithPreVerifiedAadhaarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HealthFacilityGeneratePassword = os
  .route({
    method: 'POST',
    path: '/v1/health/facility/generate/password',
    tags: ['Health Facility'],
    summary: 'Generates password for heath facility id.',
    description: 'Generates password for heath facility id.',
  })
  .input(HealthFacilityPasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HealthFacilityGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/health/facility/generateOtp',
    tags: ['Health Facility'],
    summary: 'Generate health hacility OTP on registrered mobile number',
    description: 'Generate health facility OTP on registrered mobile number',
  })
  .input(AadharOtpGenerateRequestPayLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1HealthFacilityGetSvgCard = os
  .route({
    method: 'GET',
    path: '/v1/health/facility/getSvgCard',
    tags: ['Health Facility'],
    summary: 'generateSvgCard',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HealthFacilityResetPassword = os
  .route({
    method: 'POST',
    path: '/v1/health/facility/reset/password',
    tags: ['Health Facility'],
    summary: 'Reset password for heath facility id.',
    description: 'Reset password for heath facility id.',
  })
  .input(HealthFacilityPasswordRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitAadhaarGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/aadhaar/generateOtp',
    tags: ['Integrated Programs'],
    summary: 'Generate Aadhaar OTP on registrered mobile number',
    description: 'Generate Aadhaar OTP on registrered mobile number',
  })
  .input(AadharOtpGenerateRequestPayLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitAadhaarVerifyAadharOtp = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    tags: ['Integrated Programs'],
    summary: 'Create health id using Aadhaar Number Otp.',
    description: 'Create health id using Aadhaar number opt',
  })
  .input(CreateHealthIdOptRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitAadhaarVerifyBio = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/aadhaar/verifyBio',
    tags: ['Integrated Programs'],
    summary: 'Create health id using Biometric Authentication.',
    description: 'Create health id using Biometric Authentication.',
  })
  .input(CreateHidBiometricRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitCreateHealthIdDemoAuth = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/createHealthId/demo/auth',
    tags: ['Integrated Programs'],
    summary: 'Create health id using Aadhaar Demo Auth.',
    description: 'Create health id using Aadhaar Demo Auth.',
  })
  .input(CreateHIdDemoAuthRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitDelink = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/delink',
    tags: ['Integrated Programs'],
    summary: 'De-Linked with hid.',
    description: 'De-Linked with hid.',
  })
  .input(HidBenefitDelinkRequestPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitLink = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/link',
    tags: ['Integrated Programs'],
    summary: 'Linked with hid.',
    description: 'Linked with hid.',
  })
  .input(HidBenefitLinkedRequestPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitMobileCreateHealthId = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/mobile/createHealthId',
    tags: ['Integrated Programs'],
    summary: 'Create health id using mobile Authentication.',
    description: 'Create health id using mobile Authentication.',
  })
  .input(CreateHidMobileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitMobileGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/mobile/generateOtp',
    tags: ['Integrated Programs'],
    summary: 'Generate mobile OTP on registrered mobile number',
    description: 'Generate mobile OTP on registrered mobile number',
  })
  .input(GenerateMobileOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitNotifyBenefit = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/notify/benefit',
    tags: ['Integrated Programs'],
    summary: 'Create health id using notify Benefit.',
    description: 'Create health id using notify Benefit.',
  })
  .input(CreateHidNotifyBenefitRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitSearchAadhaar = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/search/aadhaar',
    tags: ['Integrated Programs'],
    summary: 'Search health id number using aadhar or aadhar token.',
    description: 'Search health id number using aadhar or aadhar token.',
  })
  .input(AadharNumberRequestPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitSearchHealthIdNumber = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/search/healthIdNumber',
    tags: ['Integrated Programs'],
    summary: 'Search benefit using health id number.',
    description: 'Search benefit using health id number',
  })
  .input(HidBenefitNameSearchRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitUpdateMobile = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/update/mobile',
    tags: ['Integrated Programs'],
    summary: 'Update mobile number for account.',
  })
  .input(HidUpdateMobiletRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitUpdateProfile = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/update/profile',
    tags: ['Integrated Programs'],
    summary: 'Update account information',
  })
  .input(HidUpdateAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1HidBenefitUpdateStatus = os
  .route({
    method: 'POST',
    path: '/v1/hid/benefit/update/status',
    tags: ['Integrated Programs'],
    summary: 'Update health id status .',
    description: 'Update health id status.',
  })
  .input(HidStatusRequestPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    tags: ['Registration with Aadhaar'],
    summary: 'Verify Aadhaar OTP on registrered mobile number to create Health ID.',
    description: 'Verify Aadhar OTP received on registrered mobile number',
  })
  .input(CreateAccountWithAadhaarOtpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarCreateHealthIdWithPreVerified = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    tags: ['Registration with Aadhaar'],
    summary: 'Create Health ID using pre-verified Aadhaar & Mobile.',
    description: 'Create Health ID using pre-verified Aadhaar & Mobile.',
  })
  .input(CreateAccountWithPreVerifiedAadhaarSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarGenerateMobileOTP = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/generateMobileOTP',
    tags: ['Registration with Aadhaar'],
    summary: 'Generate Mobile OTP for verification.',
    description: 'Generate Mobile OTP to verify mobile number.',
  })
  .input(GenerateMobileOTPForTxnRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/generateOtp',
    tags: ['Registration with Aadhaar'],
    summary: 'Generate Aadhaar OTP on registrered mobile number',
    description: 'Generate Aadhaar OTP on registrered mobile number',
  })
  .input(AadharOtpGenerateRequestPayLoadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarResendAadhaarOtp = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/resendAadhaarOtp',
    tags: ['Registration with Aadhaar'],
    summary: 'Resend Aadhaar OTP on registrered mobile number to create Health ID.',
    description: 'Resend Aadhar OTP on registrered mobile number',
  })
  .input(ResendOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarSearchAadhar = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/search/aadhar',
    tags: ['Registration with Aadhaar'],
    summary: 'Search health id number using aadhar.',
    description: 'Search health id number using aadhar.',
  })
  .input(AadharNumberRequestPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarVerifyBio = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/verifyBio',
    tags: ['Registration with Aadhaar'],
    summary: 'Verify Aadhaar using biometrics.',
    description: 'Verify Aadhaar using biometrics',
  })
  .input(VerifyAadhaarWithBioSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarVerifyMobileOTP = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/verifyMobileOTP',
    tags: ['Registration with Aadhaar'],
    summary: 'Verify Mobile OTP in an existing transaction.',
    description: 'Verify Mobile OTP in an existing transaction.',
  })
  .input(VerifyMobileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationAadhaarVerifyOTP = os
  .route({
    method: 'POST',
    path: '/v1/registration/aadhaar/verifyOTP',
    tags: ['Registration with Aadhaar'],
    summary: 'Verify Aadhaar OTP and continue for mobile verification.',
    description: 'Verify Aadhaar OTP received on registrered mobile number',
  })
  .input(VerifyAadhaarOtpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationMobileCreateHealthId = os
  .route({
    method: 'POST',
    path: '/v1/registration/mobile/createHealthId',
    tags: ['Registration with mobile number'],
    summary: 'Create Health ID with verified mobile token',
  })
  .input(CreateAccountByVerifiedMobileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationMobileGenerateOtp = os
  .route({
    method: 'POST',
    path: '/v1/registration/mobile/generateOtp',
    tags: ['Registration with mobile number'],
    summary: 'Generate Mobile OTP to start registration',
    description: 'Generate Mobile OTP to start registration transaction.',
  })
  .input(GenerateMobileOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationMobileResendOtp = os
  .route({
    method: 'POST',
    path: '/v1/registration/mobile/resendOtp',
    tags: ['Registration with mobile number'],
    summary: 'Resend Mobile OTP for Health ID registration',
    description:
      'Resend Mobile OTP in an existing transaction in case previous OTP is not received.',
  })
  .input(ResendOTPRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1RegistrationMobileVerifyOtp = os
  .route({
    method: 'POST',
    path: '/v1/registration/mobile/verifyOtp',
    tags: ['Registration with mobile number'],
    summary: 'Verify Mobile OTP sent as part of registration transaction.',
    description: 'Verify Mobile OTP in current registration transaction.',
  })
  .input(VerifyMobileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SearchExistsByHealthId = os
  .route({
    method: 'POST',
    path: '/v1/search/existsByHealthId',
    tags: ['Search'],
    summary: 'Search a user by Health IDs.',
  })
  .input(SearchByHealthIdRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SearchSearchByHealthId = os
  .route({
    method: 'POST',
    path: '/v1/search/searchByHealthId',
    tags: ['Search'],
    summary: 'Search a user by Health ID Number.',
  })
  .input(SearchByHealthIdRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SearchSearchByMobile = os
  .route({
    method: 'POST',
    path: '/v1/search/searchByMobile',
    tags: ['Search'],
    summary: 'Search users with a mobile number.',
  })
  .input(SearchByMobileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
