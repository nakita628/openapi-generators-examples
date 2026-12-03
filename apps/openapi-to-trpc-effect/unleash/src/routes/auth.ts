import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  TokenUserSchemaSchema,
  UserSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthSimpleLogin: t.procedure
    .input(Schema.toStandardSchemaV1(LoginSchemaSchema))
    .output(Schema.toStandardSchemaV1(UserSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthResetValidate: t.procedure
    .output(Schema.toStandardSchemaV1(TokenUserSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ChangePasswordSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetValidatePassword: t.procedure
    .input(Schema.toStandardSchemaV1(ValidatePasswordSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPasswordEmail: t.procedure
    .input(Schema.toStandardSchemaV1(EmailSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
