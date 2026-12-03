import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  postV1AccountAadhaarVerifyOTP: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyAadhaarOtpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountBenefits: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountChangePasswdByAadhaar: t.procedure
    .input(Schema.toStandardSchemaV1(HidOtpRequestPaylaodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountChangePasswdByMobile: t.procedure
    .input(Schema.toStandardSchemaV1(HidOtpRequestPaylaodSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountChangePasswdGenerateAadhaarOTP: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountChangePasswdGenerateMobileOTP: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(HidChangePasswordRequestPayloadSchema))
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
  postV1AccountProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountProfile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountQrCode: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountToken: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateTokenRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthAuthPassword: t.procedure
    .input(Schema.toStandardSchemaV1(JwtRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthAuthWithMobile: t.procedure
    .input(Schema.toStandardSchemaV1(AuthMobileOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthAuthWithMobileToken: t.procedure
    .input(Schema.toStandardSchemaV1(AuthWithMobileTxnAndUserDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AuthCert: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AuthConfirmWithAadhaarBio: t.procedure
    .input(Schema.toStandardSchemaV1(AuthAccountAadhaarBioRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithAadhaarOtp: t.procedure
    .input(Schema.toStandardSchemaV1(AuthAccountAadhaarOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithDemographics: t.procedure
    .input(Schema.toStandardSchemaV1(AuthAccountWithDemographicsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithMobileOTP: t.procedure
    .input(Schema.toStandardSchemaV1(AuthAccountMobileOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthConfirmWithPassword: t.procedure
    .input(Schema.toStandardSchemaV1(AuthWithPasswordRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthInit: t.procedure
    .input(Schema.toStandardSchemaV1(AuthInitRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthResendAuthOTP: t.procedure
    .input(Schema.toStandardSchemaV1(ResendOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForgotHealthIdAadhaar: t.procedure
    .input(Schema.toStandardSchemaV1(AuthAccountAadhaarOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForgotHealthIdAadhaarGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForgotHealthIdMobile: t.procedure
    .input(Schema.toStandardSchemaV1(RetriveHealthIdMobilePayLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForgotHealthIdMobileGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HaLgdDistricts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stateCode: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HaLgdStates: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1HaTags: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HaTags: t.procedure.input(Schema.toStandardSchemaV1(TagRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1HaTags: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HealthFacilityAuthenticate: t.procedure
    .input(Schema.toStandardSchemaV1(HealthFacilityAuthenticationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(HealthFacilityChangedPasswordRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityCreateHealthIdWithPreVerified: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountWithPreVerifiedAadhaarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityGeneratePassword: t.procedure
    .input(Schema.toStandardSchemaV1(HealthFacilityPasswordRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HealthFacilityGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HealthFacilityGetSvgCard: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1HealthFacilityResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(HealthFacilityPasswordRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitAadhaarGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitAadhaarVerifyAadharOtp: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHealthIdOptRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitAadhaarVerifyBio: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHidBiometricRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitCreateHealthIdDemoAuth: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHIdDemoAuthRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitDelink: t.procedure
    .input(Schema.toStandardSchemaV1(HidBenefitDelinkRequestPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitLink: t.procedure
    .input(Schema.toStandardSchemaV1(HidBenefitLinkedRequestPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitMobileCreateHealthId: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHidMobileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitMobileGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitNotifyBenefit: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHidNotifyBenefitRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitSearchAadhaar: t.procedure
    .input(Schema.toStandardSchemaV1(AadharNumberRequestPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitSearchHealthIdNumber: t.procedure
    .input(Schema.toStandardSchemaV1(HidBenefitNameSearchRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitUpdateMobile: t.procedure
    .input(Schema.toStandardSchemaV1(HidUpdateMobiletRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitUpdateProfile: t.procedure
    .input(Schema.toStandardSchemaV1(HidUpdateAccountRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HidBenefitUpdateStatus: t.procedure
    .input(Schema.toStandardSchemaV1(HidStatusRequestPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtp: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountWithAadhaarOtpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarCreateHealthIdWithPreVerified: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountWithPreVerifiedAadhaarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarGenerateMobileOTP: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateMobileOTPForTxnRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarResendAadhaarOtp: t.procedure
    .input(Schema.toStandardSchemaV1(ResendOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarSearchAadhar: t.procedure
    .input(Schema.toStandardSchemaV1(AadharNumberRequestPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarVerifyBio: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyAadhaarWithBioSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarVerifyMobileOTP: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyMobileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationAadhaarVerifyOTP: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyAadhaarOtpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationMobileCreateHealthId: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountByVerifiedMobileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationMobileGenerateOtp: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationMobileResendOtp: t.procedure
    .input(Schema.toStandardSchemaV1(ResendOTPRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RegistrationMobileVerifyOtp: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyMobileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SearchExistsByHealthId: t.procedure
    .input(Schema.toStandardSchemaV1(SearchByHealthIdRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SearchSearchByHealthId: t.procedure
    .input(Schema.toStandardSchemaV1(SearchByHealthIdRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SearchSearchByMobile: t.procedure
    .input(Schema.toStandardSchemaV1(SearchByMobileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
