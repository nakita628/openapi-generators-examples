import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AccountAadhaarGenerateOTP: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountAadhaarVerifyOTP: t.procedure.input(VerifyAadhaarOtpSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountBenefits: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountChangePasswdByAadhaar: t.procedure.input(HidOtpRequestPaylaodSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountChangePasswdByMobile: t.procedure.input(HidOtpRequestPaylaodSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountChangePasswdGenerateAadhaarOTP: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountChangePasswdGenerateMobileOTP: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountChangePassword: t.procedure
    .input(HidChangePasswordRequestPayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountGetCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountGetPngCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountGetSvgCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountProfile: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountProfile: t.procedure.input(UpdateAccountRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1AccountProfile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountQrCode: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountToken: t.procedure.input(ValidateTokenRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthAuthPassword: t.procedure.input(JwtRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthAuthWithMobile: t.procedure.input(AuthMobileOTPRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthAuthWithMobileToken: t.procedure
    .input(AuthWithMobileTxnAndUserDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AuthCert: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthConfirmWithAadhaarBio: t.procedure
    .input(AuthAccountAadhaarBioRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithAadhaarOtp: t.procedure
    .input(AuthAccountAadhaarOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithDemographics: t.procedure
    .input(AuthAccountWithDemographicsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithMobileOTP: t.procedure
    .input(AuthAccountMobileOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithPassword: t.procedure.input(AuthWithPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthInit: t.procedure.input(AuthInitRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthResendAuthOTP: t.procedure.input(ResendOTPRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ForgotHealthIdAadhaar: t.procedure
    .input(AuthAccountAadhaarOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForgotHealthIdAadhaarGenerateOtp: t.procedure
    .input(AadharOtpGenerateRequestPayLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForgotHealthIdMobile: t.procedure.input(RetriveHealthIdMobilePayLoadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ForgotHealthIdMobileGenerateOtp: t.procedure
    .input(GenerateMobileOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HaLgdDistricts: t.procedure.input(v.object({ stateCode: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1HaLgdStates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1HaTags: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HaTags: t.procedure.input(TagRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1HaTags: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HealthFacilityAuthenticate: t.procedure
    .input(HealthFacilityAuthenticationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityChangePassword: t.procedure
    .input(HealthFacilityChangedPasswordRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityCreateHealthIdWithPreVerified: t.procedure
    .input(CreateAccountWithPreVerifiedAadhaarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityGeneratePassword: t.procedure
    .input(HealthFacilityPasswordRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityGenerateOtp: t.procedure
    .input(AadharOtpGenerateRequestPayLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HealthFacilityGetSvgCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HealthFacilityResetPassword: t.procedure
    .input(HealthFacilityPasswordRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitAadhaarGenerateOtp: t.procedure
    .input(AadharOtpGenerateRequestPayLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitAadhaarVerifyAadharOtp: t.procedure
    .input(CreateHealthIdOptRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitAadhaarVerifyBio: t.procedure
    .input(CreateHidBiometricRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitCreateHealthIdDemoAuth: t.procedure
    .input(CreateHIdDemoAuthRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitDelink: t.procedure.input(HidBenefitDelinkRequestPayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HidBenefitLink: t.procedure.input(HidBenefitLinkedRequestPayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HidBenefitMobileCreateHealthId: t.procedure
    .input(CreateHidMobileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitMobileGenerateOtp: t.procedure
    .input(GenerateMobileOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitNotifyBenefit: t.procedure
    .input(CreateHidNotifyBenefitRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitSearchAadhaar: t.procedure
    .input(AadharNumberRequestPayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitSearchHealthIdNumber: t.procedure
    .input(HidBenefitNameSearchRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitUpdateMobile: t.procedure.input(HidUpdateMobiletRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HidBenefitUpdateProfile: t.procedure.input(HidUpdateAccountRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HidBenefitUpdateStatus: t.procedure.input(HidStatusRequestPayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp: t.procedure
    .input(CreateAccountWithAadhaarOtpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarCreateHealthIdWithPreVerified: t.procedure
    .input(CreateAccountWithPreVerifiedAadhaarSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarGenerateMobileOTP: t.procedure
    .input(GenerateMobileOTPForTxnRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarGenerateOtp: t.procedure
    .input(AadharOtpGenerateRequestPayLoadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarResendAadhaarOtp: t.procedure
    .input(ResendOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarSearchAadhar: t.procedure
    .input(AadharNumberRequestPayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarVerifyBio: t.procedure.input(VerifyAadhaarWithBioSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1RegistrationAadhaarVerifyMobileOTP: t.procedure
    .input(VerifyMobileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarVerifyOTP: t.procedure.input(VerifyAadhaarOtpSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1RegistrationMobileCreateHealthId: t.procedure
    .input(CreateAccountByVerifiedMobileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationMobileGenerateOtp: t.procedure
    .input(GenerateMobileOTPRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationMobileResendOtp: t.procedure.input(ResendOTPRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1RegistrationMobileVerifyOtp: t.procedure.input(VerifyMobileRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SearchExistsByHealthId: t.procedure.input(SearchByHealthIdRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SearchSearchByHealthId: t.procedure.input(SearchByHealthIdRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SearchSearchByMobile: t.procedure.input(SearchByMobileRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
