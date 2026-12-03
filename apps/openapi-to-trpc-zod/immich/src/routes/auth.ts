import { initTRPC, TRPCError } from '@trpc/server'
import {
  AuthCodeCreateDtoSchema,
  AuthCodeExchangeDtoSchema,
  AuthCodeResponseDtoSchema,
  AuthStatusResponseDtoSchema,
  ChangePasswordDtoSchema,
  LoginCredentialDtoSchema,
  LoginResponseDtoSchema,
  LogoutResponseDtoSchema,
  PinCodeChangeDtoSchema,
  PinCodeResetDtoSchema,
  PinCodeSetupDtoSchema,
  SessionUnlockDtoSchema,
  SignUpDtoSchema,
  UserAdminResponseDtoSchema,
  ValidateAccessTokenResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthAdminSignUp: t.procedure
    .input(SignUpDtoSchema)
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthChangePassword: t.procedure
    .input(ChangePasswordDtoSchema)
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCode: t.procedure
    .input(AuthCodeCreateDtoSchema)
    .output(AuthCodeResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthExchange: t.procedure
    .input(AuthCodeExchangeDtoSchema)
    .output(LoginResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogin: t.procedure
    .input(LoginCredentialDtoSchema)
    .output(LoginResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.output(LogoutResponseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthPinCode: t.procedure.input(PinCodeChangeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPinCode: t.procedure.input(PinCodeSetupDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthPinCode: t.procedure.input(PinCodeResetDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthSessionLock: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthSessionUnlock: t.procedure.input(SessionUnlockDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthStatus: t.procedure.output(AuthStatusResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthValidateToken: t.procedure.output(ValidateAccessTokenResponseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
