import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SignUpDtoSchema))
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(ChangePasswordDtoSchema))
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCode: t.procedure
    .input(Schema.toStandardSchemaV1(AuthCodeCreateDtoSchema))
    .output(Schema.toStandardSchemaV1(AuthCodeResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthExchange: t.procedure
    .input(Schema.toStandardSchemaV1(AuthCodeExchangeDtoSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginCredentialDtoSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure
    .output(Schema.toStandardSchemaV1(LogoutResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthPinCode: t.procedure
    .input(Schema.toStandardSchemaV1(PinCodeChangeDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPinCode: t.procedure
    .input(Schema.toStandardSchemaV1(PinCodeSetupDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthPinCode: t.procedure
    .input(Schema.toStandardSchemaV1(PinCodeResetDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSessionLock: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthSessionUnlock: t.procedure
    .input(Schema.toStandardSchemaV1(SessionUnlockDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthStatus: t.procedure
    .output(Schema.toStandardSchemaV1(AuthStatusResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthValidateToken: t.procedure
    .output(Schema.toStandardSchemaV1(ValidateAccessTokenResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
