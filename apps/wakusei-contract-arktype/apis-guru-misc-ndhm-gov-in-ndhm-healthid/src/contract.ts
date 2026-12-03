import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postV1AccountAadhaarGenerateOTP: oc.route({
    method: 'POST',
    path: '/v1/account/aadhaar/generateOTP',
    tags: ['Profile'],
    summary: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
    description: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
  }),
  postV1AccountAadhaarVerifyOTP: oc
    .route({
      method: 'POST',
      path: '/v1/account/aadhaar/verifyOTP',
      tags: ['Profile'],
      summary: 'Verify Aadhaar OTP to complete KYC/re-KYC verification.',
      description: 'Verify Aadhaar OTP to complete KYC/re-KYC verification',
    })
    .input(VerifyAadhaarOtpSchema),
  getV1AccountBenefits: oc.route({
    method: 'GET',
    path: '/v1/account/benefits',
    tags: ['Profile'],
    summary: 'Get List of Benefits associated with HealthID.',
  }),
  postV1AccountChangePasswdByAadhaar: oc
    .route({
      method: 'POST',
      path: '/v1/account/change/passwd/byAadhaar',
      tags: ['Profile'],
      summary: 'Change password via Aadhar for heath id.',
      description: 'Change password via Aadhar for heath id.',
    })
    .input(HidOtpRequestPaylaodSchema),
  postV1AccountChangePasswdByMobile: oc
    .route({
      method: 'POST',
      path: '/v1/account/change/passwd/byMobile',
      tags: ['Profile'],
      summary: 'Change password via mobile for heath id.',
      description: 'Change password via mobile for heath id.',
    })
    .input(HidOtpRequestPaylaodSchema),
  getV1AccountChangePasswdGenerateAadhaarOTP: oc.route({
    method: 'GET',
    path: '/v1/account/change/passwd/generateAadhaarOTP',
    tags: ['Profile'],
    summary: 'Generate Aadhaar OTP on registrered mobile number.',
    description: 'Generate Aadhaar OTP on registrered mobile number.',
  }),
  getV1AccountChangePasswdGenerateMobileOTP: oc.route({
    method: 'GET',
    path: '/v1/account/change/passwd/generateMobileOTP',
    tags: ['Profile'],
    summary: 'Generate Mobile OTP to start registration.',
    description: 'Generate Mobile OTP to start registration.',
  }),
  postV1AccountChangePassword: oc
    .route({
      method: 'POST',
      path: '/v1/account/change/password',
      tags: ['Profile'],
      summary: 'Change password via password for heath id.',
      description: 'Change password via password for heath id.',
    })
    .input(HidChangePasswordRequestPayloadSchema),
  getV1AccountGetCard: oc.route({
    method: 'GET',
    path: '/v1/account/getCard',
    tags: ['Profile'],
    summary: 'Generate Health ID card in PDF format',
  }),
  getV1AccountGetPngCard: oc.route({
    method: 'GET',
    path: '/v1/account/getPngCard',
    tags: ['Profile'],
    summary: 'Generate Health ID card PNG',
  }),
  getV1AccountGetSvgCard: oc.route({
    method: 'GET',
    path: '/v1/account/getSvgCard',
    tags: ['Profile'],
    summary: 'Generate Health ID card SVG',
  }),
  getV1AccountProfile: oc.route({
    method: 'GET',
    path: '/v1/account/profile',
    tags: ['Profile'],
    summary: 'Get account information.',
  }),
  postV1AccountProfile: oc
    .route({
      method: 'POST',
      path: '/v1/account/profile',
      tags: ['Profile'],
      summary: 'Update account information',
    })
    .input(UpdateAccountRequestSchema),
  deleteV1AccountProfile: oc.route({
    method: 'DELETE',
    path: '/v1/account/profile',
    tags: ['Profile'],
    summary: 'Delete account',
  }),
  getV1AccountQrCode: oc.route({
    method: 'GET',
    path: '/v1/account/qrCode',
    tags: ['Profile'],
    summary: 'Get Quick Response code in PNG format for this account.',
  }),
  postV1AccountToken: oc
    .route({
      method: 'POST',
      path: '/v1/account/token',
      tags: ['Profile'],
      summary: 'Validate auth token',
    })
    .input(ValidateTokenRequestSchema),
  postV1AuthAuthPassword: oc
    .route({
      method: 'POST',
      path: '/v1/auth/authPassword',
      tags: ['Authentication'],
      summary: 'Authenticate using Health ID number / Health ID and password',
    })
    .input(JwtRequestSchema),
  postV1AuthAuthWithMobile: oc
    .route({
      method: 'POST',
      path: '/v1/auth/authWithMobile',
      tags: ['Authentication'],
      summary: 'Authenticate request to generate Mobile OTP using Health ID number / Health ID',
    })
    .input(AuthMobileOTPRequestSchema),
  postV1AuthAuthWithMobileToken: oc
    .route({
      method: 'POST',
      path: '/v1/auth/authWithMobileToken',
      tags: ['Authentication'],
      summary: 'Authenticate using verified Mobile Number and user data',
    })
    .input(AuthWithMobileTxnAndUserDataSchema),
  getV1AuthCert: oc.route({
    method: 'GET',
    path: '/v1/auth/cert',
    tags: ['Authentication'],
    summary: 'Auth token public key.',
  }),
  postV1AuthConfirmWithAadhaarBio: oc
    .route({
      method: 'POST',
      path: '/v1/auth/confirmWithAadhaarBio',
      tags: ['Authentication'],
      summary: 'Authentication with Aadhaar Biometric based auth transaction.',
    })
    .input(AuthAccountAadhaarBioRequestSchema),
  postV1AuthConfirmWithAadhaarOtp: oc
    .route({
      method: 'POST',
      path: '/v1/auth/confirmWithAadhaarOtp',
      tags: ['Authentication'],
      summary: 'Authentication with Aadhaar OTP based auth transaction.',
    })
    .input(AuthAccountAadhaarOTPRequestSchema),
  postV1AuthConfirmWithDemographics: oc
    .route({
      method: 'POST',
      path: '/v1/auth/confirmWithDemographics',
      tags: ['Authentication'],
      summary: 'Authenticate using demographic data of user.',
    })
    .input(AuthAccountWithDemographicsRequestSchema),
  postV1AuthConfirmWithMobileOTP: oc
    .route({
      method: 'POST',
      path: '/v1/auth/confirmWithMobileOTP',
      tags: ['Authentication'],
      summary: 'Authentication with Mobile OTP based auth transaction.',
    })
    .input(AuthAccountMobileOTPRequestSchema),
  postV1AuthConfirmWithPassword: oc
    .route({
      method: 'POST',
      path: '/v1/auth/confirmWithPassword',
      tags: ['Authentication'],
      summary: 'Authentication with PASSWORD based auth transaction.',
    })
    .input(AuthWithPasswordRequestSchema),
  postV1AuthInit: oc
    .route({
      method: 'POST',
      path: '/v1/auth/init',
      tags: ['Authentication'],
      summary: 'Initiate authentication process for given Health ID',
    })
    .input(AuthInitRequestSchema),
  postV1AuthResendAuthOTP: oc
    .route({
      method: 'POST',
      path: '/v1/auth/resendAuthOTP',
      tags: ['Authentication'],
      summary: 'Resend Aadhaar/Mobile OTP for Authentication Transaction.',
    })
    .input(ResendOTPRequestSchema),
  postV1ForgotHealthIdAadhaar: oc
    .route({
      method: 'POST',
      path: '/v1/forgot/healthId/aadhaar',
      tags: ['Forgot health id/number'],
      summary: 'Verify aadhar OTP sent as part of forgetHealth id.',
      description: 'Verify aadhar OTP sent as part of forgetHealth id.',
    })
    .input(AuthAccountAadhaarOTPRequestSchema),
  postV1ForgotHealthIdAadhaarGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/forgot/healthId/aadhaar/generateOtp',
      tags: ['Forgot health id/number'],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      description: 'Generate Aadhaar OTP on registrered mobile number',
    })
    .input(AadharOtpGenerateRequestPayLoadSchema),
  postV1ForgotHealthIdMobile: oc
    .route({
      method: 'POST',
      path: '/v1/forgot/healthId/mobile',
      tags: ['Forgot health id/number'],
      summary: 'Verify Mobile OTP sent as  part of forgetHealth id.',
      description: 'Verify Mobile OTP sent as  part of forgetHealth id.',
    })
    .input(RetriveHealthIdMobilePayLoadSchema),
  postV1ForgotHealthIdMobileGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/forgot/healthId/mobile/generateOtp',
      tags: ['Forgot health id/number'],
      summary: 'Generate Mobile OTP to start registration',
      description: 'Generate Mobile OTP to start registration transaction.',
    })
    .input(GenerateMobileOTPRequestSchema),
  getV1HaLgdDistricts: oc
    .route({
      method: 'GET',
      path: '/v1/ha/lgd/districts',
      tags: ['Utility'],
      summary: 'Get a list of districts in a given  State as per LGD.',
    })
    .input(type({ stateCode: type('string') })),
  getV1HaLgdStates: oc.route({
    method: 'GET',
    path: '/v1/ha/lgd/states',
    tags: ['Utility'],
    summary: 'Get a list of states as per LGD.',
  }),
  getV1HaTags: oc.route({
    method: 'GET',
    path: '/v1/ha/tags',
    tags: ['Tags'],
    summary: 'Get list of Tags against HealthID.',
  }),
  postV1HaTags: oc
    .route({
      method: 'POST',
      path: '/v1/ha/tags',
      tags: ['Tags'],
      summary: 'Add tag against HealthId.',
    })
    .input(TagRequestSchema),
  deleteV1HaTags: oc.route({
    method: 'DELETE',
    path: '/v1/ha/tags',
    tags: ['Tags'],
    summary: 'Delete tag against HealthId.',
  }),
  postV1HealthFacilityAuthenticate: oc
    .route({
      method: 'POST',
      path: '/v1/health/facility/authenticate',
      tags: ['Health Facility'],
      summary: 'Generate token for heath facility id.',
      description: 'Generate token for heath facility id.',
    })
    .input(HealthFacilityAuthenticationRequestSchema),
  postV1HealthFacilityChangePassword: oc
    .route({
      method: 'POST',
      path: '/v1/health/facility/change/password',
      tags: ['Health Facility'],
      summary: 'Change password for heath facility id.',
      description: 'Change password for heath facility id.',
    })
    .input(HealthFacilityChangedPasswordRequestSchema),
  postV1HealthFacilityCreateHealthIdWithPreVerified: oc
    .route({
      method: 'POST',
      path: '/v1/health/facility/createHealthIdWithPreVerified',
      tags: ['Health Facility'],
      summary: 'Generate Health ID card SVG',
    })
    .input(CreateAccountWithPreVerifiedAadhaarSchema),
  postV1HealthFacilityGeneratePassword: oc
    .route({
      method: 'POST',
      path: '/v1/health/facility/generate/password',
      tags: ['Health Facility'],
      summary: 'Generates password for heath facility id.',
      description: 'Generates password for heath facility id.',
    })
    .input(HealthFacilityPasswordRequestSchema),
  postV1HealthFacilityGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/health/facility/generateOtp',
      tags: ['Health Facility'],
      summary: 'Generate health hacility OTP on registrered mobile number',
      description: 'Generate health facility OTP on registrered mobile number',
    })
    .input(AadharOtpGenerateRequestPayLoadSchema),
  getV1HealthFacilityGetSvgCard: oc.route({
    method: 'GET',
    path: '/v1/health/facility/getSvgCard',
    tags: ['Health Facility'],
    summary: 'generateSvgCard',
  }),
  postV1HealthFacilityResetPassword: oc
    .route({
      method: 'POST',
      path: '/v1/health/facility/reset/password',
      tags: ['Health Facility'],
      summary: 'Reset password for heath facility id.',
      description: 'Reset password for heath facility id.',
    })
    .input(HealthFacilityPasswordRequestSchema),
  postV1HidBenefitAadhaarGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/aadhaar/generateOtp',
      tags: ['Integrated Programs'],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      description: 'Generate Aadhaar OTP on registrered mobile number',
    })
    .input(AadharOtpGenerateRequestPayLoadSchema),
  postV1HidBenefitAadhaarVerifyAadharOtp: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/aadhaar/verifyAadharOtp',
      tags: ['Integrated Programs'],
      summary: 'Create health id using Aadhaar Number Otp.',
      description: 'Create health id using Aadhaar number opt',
    })
    .input(CreateHealthIdOptRequestSchema),
  postV1HidBenefitAadhaarVerifyBio: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/aadhaar/verifyBio',
      tags: ['Integrated Programs'],
      summary: 'Create health id using Biometric Authentication.',
      description: 'Create health id using Biometric Authentication.',
    })
    .input(CreateHidBiometricRequestSchema),
  postV1HidBenefitCreateHealthIdDemoAuth: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/createHealthId/demo/auth',
      tags: ['Integrated Programs'],
      summary: 'Create health id using Aadhaar Demo Auth.',
      description: 'Create health id using Aadhaar Demo Auth.',
    })
    .input(CreateHIdDemoAuthRequestSchema),
  postV1HidBenefitDelink: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/delink',
      tags: ['Integrated Programs'],
      summary: 'De-Linked with hid.',
      description: 'De-Linked with hid.',
    })
    .input(HidBenefitDelinkRequestPayloadSchema),
  postV1HidBenefitLink: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/link',
      tags: ['Integrated Programs'],
      summary: 'Linked with hid.',
      description: 'Linked with hid.',
    })
    .input(HidBenefitLinkedRequestPayloadSchema),
  postV1HidBenefitMobileCreateHealthId: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/mobile/createHealthId',
      tags: ['Integrated Programs'],
      summary: 'Create health id using mobile Authentication.',
      description: 'Create health id using mobile Authentication.',
    })
    .input(CreateHidMobileRequestSchema),
  postV1HidBenefitMobileGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/mobile/generateOtp',
      tags: ['Integrated Programs'],
      summary: 'Generate mobile OTP on registrered mobile number',
      description: 'Generate mobile OTP on registrered mobile number',
    })
    .input(GenerateMobileOTPRequestSchema),
  postV1HidBenefitNotifyBenefit: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/notify/benefit',
      tags: ['Integrated Programs'],
      summary: 'Create health id using notify Benefit.',
      description: 'Create health id using notify Benefit.',
    })
    .input(CreateHidNotifyBenefitRequestSchema),
  postV1HidBenefitSearchAadhaar: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/search/aadhaar',
      tags: ['Integrated Programs'],
      summary: 'Search health id number using aadhar or aadhar token.',
      description: 'Search health id number using aadhar or aadhar token.',
    })
    .input(AadharNumberRequestPayloadSchema),
  postV1HidBenefitSearchHealthIdNumber: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/search/healthIdNumber',
      tags: ['Integrated Programs'],
      summary: 'Search benefit using health id number.',
      description: 'Search benefit using health id number',
    })
    .input(HidBenefitNameSearchRequestSchema),
  postV1HidBenefitUpdateMobile: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/update/mobile',
      tags: ['Integrated Programs'],
      summary: 'Update mobile number for account.',
    })
    .input(HidUpdateMobiletRequestSchema),
  postV1HidBenefitUpdateProfile: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/update/profile',
      tags: ['Integrated Programs'],
      summary: 'Update account information',
    })
    .input(HidUpdateAccountRequestSchema),
  postV1HidBenefitUpdateStatus: oc
    .route({
      method: 'POST',
      path: '/v1/hid/benefit/update/status',
      tags: ['Integrated Programs'],
      summary: 'Update health id status .',
      description: 'Update health id status.',
    })
    .input(HidStatusRequestPayloadSchema),
  postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Aadhaar OTP on registrered mobile number to create Health ID.',
      description: 'Verify Aadhar OTP received on registrered mobile number',
    })
    .input(CreateAccountWithAadhaarOtpSchema),
  postV1RegistrationAadhaarCreateHealthIdWithPreVerified: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/createHealthIdWithPreVerified',
      tags: ['Registration with Aadhaar'],
      summary: 'Create Health ID using pre-verified Aadhaar & Mobile.',
      description: 'Create Health ID using pre-verified Aadhaar & Mobile.',
    })
    .input(CreateAccountWithPreVerifiedAadhaarSchema),
  postV1RegistrationAadhaarGenerateMobileOTP: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/generateMobileOTP',
      tags: ['Registration with Aadhaar'],
      summary: 'Generate Mobile OTP for verification.',
      description: 'Generate Mobile OTP to verify mobile number.',
    })
    .input(GenerateMobileOTPForTxnRequestSchema),
  postV1RegistrationAadhaarGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/generateOtp',
      tags: ['Registration with Aadhaar'],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      description: 'Generate Aadhaar OTP on registrered mobile number',
    })
    .input(AadharOtpGenerateRequestPayLoadSchema),
  postV1RegistrationAadhaarResendAadhaarOtp: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/resendAadhaarOtp',
      tags: ['Registration with Aadhaar'],
      summary: 'Resend Aadhaar OTP on registrered mobile number to create Health ID.',
      description: 'Resend Aadhar OTP on registrered mobile number',
    })
    .input(ResendOTPRequestSchema),
  postV1RegistrationAadhaarSearchAadhar: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/search/aadhar',
      tags: ['Registration with Aadhaar'],
      summary: 'Search health id number using aadhar.',
      description: 'Search health id number using aadhar.',
    })
    .input(AadharNumberRequestPayloadSchema),
  postV1RegistrationAadhaarVerifyBio: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/verifyBio',
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Aadhaar using biometrics.',
      description: 'Verify Aadhaar using biometrics',
    })
    .input(VerifyAadhaarWithBioSchema),
  postV1RegistrationAadhaarVerifyMobileOTP: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/verifyMobileOTP',
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Mobile OTP in an existing transaction.',
      description: 'Verify Mobile OTP in an existing transaction.',
    })
    .input(VerifyMobileRequestSchema),
  postV1RegistrationAadhaarVerifyOTP: oc
    .route({
      method: 'POST',
      path: '/v1/registration/aadhaar/verifyOTP',
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Aadhaar OTP and continue for mobile verification.',
      description: 'Verify Aadhaar OTP received on registrered mobile number',
    })
    .input(VerifyAadhaarOtpSchema),
  postV1RegistrationMobileCreateHealthId: oc
    .route({
      method: 'POST',
      path: '/v1/registration/mobile/createHealthId',
      tags: ['Registration with mobile number'],
      summary: 'Create Health ID with verified mobile token',
    })
    .input(CreateAccountByVerifiedMobileRequestSchema),
  postV1RegistrationMobileGenerateOtp: oc
    .route({
      method: 'POST',
      path: '/v1/registration/mobile/generateOtp',
      tags: ['Registration with mobile number'],
      summary: 'Generate Mobile OTP to start registration',
      description: 'Generate Mobile OTP to start registration transaction.',
    })
    .input(GenerateMobileOTPRequestSchema),
  postV1RegistrationMobileResendOtp: oc
    .route({
      method: 'POST',
      path: '/v1/registration/mobile/resendOtp',
      tags: ['Registration with mobile number'],
      summary: 'Resend Mobile OTP for Health ID registration',
      description:
        'Resend Mobile OTP in an existing transaction in case previous OTP is not received.',
    })
    .input(ResendOTPRequestSchema),
  postV1RegistrationMobileVerifyOtp: oc
    .route({
      method: 'POST',
      path: '/v1/registration/mobile/verifyOtp',
      tags: ['Registration with mobile number'],
      summary: 'Verify Mobile OTP sent as part of registration transaction.',
      description: 'Verify Mobile OTP in current registration transaction.',
    })
    .input(VerifyMobileRequestSchema),
  postV1SearchExistsByHealthId: oc
    .route({
      method: 'POST',
      path: '/v1/search/existsByHealthId',
      tags: ['Search'],
      summary: 'Search a user by Health IDs.',
    })
    .input(SearchByHealthIdRequestSchema),
  postV1SearchSearchByHealthId: oc
    .route({
      method: 'POST',
      path: '/v1/search/searchByHealthId',
      tags: ['Search'],
      summary: 'Search a user by Health ID Number.',
    })
    .input(SearchByHealthIdRequestSchema),
  postV1SearchSearchByMobile: oc
    .route({
      method: 'POST',
      path: '/v1/search/searchByMobile',
      tags: ['Search'],
      summary: 'Search users with a mobile number.',
    })
    .input(SearchByMobileRequestSchema),
}
