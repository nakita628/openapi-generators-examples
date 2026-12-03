import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckPasswordStrengthExistingUserRequestBodySchema,
  CheckPasswordStrengthExistingUserResponseSchema,
  TwoFactorAuthConfigureOTPRequestBodySchema,
  TwoFactorAuthConfigureOTPResponseSchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureResponseSchema,
  UserAccountInvitesAcceptResponseSchema,
  UserAccountInvitesListResponseSchema,
  UserAccountInvitesRejectResponseSchema,
  UserAuthenticationMethodDeleteResponseSchema,
  UserAuthenticationMethodsListResponseSchema,
  UserExpireTokensResponseSchema,
  UserInfoResponseSchema,
  UserLogoutResponseSchema,
  UserPasswordChangeRequestBodySchema,
  UserPasswordChangeResponseSchema,
  UserUpdateRequestBodySchema,
  UserUpdateResponseSchema,
  ValidateReferralCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  postMePasswordStrength: t.procedure
    .input(CheckPasswordStrengthExistingUserRequestBodySchema)
    .output(CheckPasswordStrengthExistingUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMe2fa: t.procedure
    .input(TwoFactorAuthConfigureRequestBodySchema)
    .output(TwoFactorAuthConfigureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMe2faOtp: t.procedure
    .input(TwoFactorAuthConfigureOTPRequestBodySchema)
    .output(TwoFactorAuthConfigureOTPResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeAccountInvitesAccept: t.procedure
    .output(UserAccountInvitesAcceptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAccountInvites: t.procedure.output(UserAccountInvitesListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMeAccountInvitesReject: t.procedure
    .output(UserAccountInvitesRejectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeAuthenticationMethodsUserAuthenticationMethodId: t.procedure
    .input(v.object({ user_authentication_method_id: v.string() }))
    .output(UserAuthenticationMethodDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAuthenticationMethods: t.procedure
    .output(UserAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeExpireTokens: t.procedure.output(UserExpireTokensResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMe: t.procedure.output(UserInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchMe: t.procedure
    .input(UserUpdateRequestBodySchema)
    .output(UserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeLogout: t.procedure.output(UserLogoutResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMePassword: t.procedure
    .input(UserPasswordChangeRequestBodySchema)
    .output(UserPasswordChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReferralValidationReferralCode: t.procedure
    .input(v.object({ referral_code: v.string() }))
    .output(ValidateReferralCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
