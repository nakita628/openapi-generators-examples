import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountInfoSchema,
  DataAccountDeletionSchema,
  DataChangeEmailSchema,
  DataChangePasswordSchema,
  DataCreateAccountSchema,
  DataLoginSchema,
  DataPasswordResetSchema,
  DataResendVerificationSchema,
  DataSendPasswordResetSchema,
  MFAMethodSchema,
  MFAResponseSchema,
  MFATicketSchema,
  MultiFactorStatusSchema,
  ResponseLoginSchema,
  ResponseTotpSecretSchema,
  ResponseVerifySchema,
  SessionInfoSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthAccountCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DataCreateAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthAccountReverify: t.procedure
    .input(Schema.toStandardSchemaV1(DataResendVerificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthAccountDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DataAccountDeletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthAccountDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthAccount: t.procedure.output(Schema.toStandardSchemaV1(AccountInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthAccountDisable: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthAccountChangePassword: t.procedure
    .input(Schema.toStandardSchemaV1(DataChangePasswordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthAccountChangeEmail: t.procedure
    .input(Schema.toStandardSchemaV1(DataChangeEmailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthAccountVerifyCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResponseVerifySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthAccountResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(DataSendPasswordResetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthAccountResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(DataPasswordResetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSessionLogin: t.procedure
    .input(Schema.toStandardSchemaV1(DataLoginSchema))
    .output(Schema.toStandardSchemaV1(ResponseLoginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSessionLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthSessionAll: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthSessionAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ revoke_self: Schema.optionalKey(Schema.NullOr(Schema.Boolean)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          friendly_name: Schema.String.annotate({ description: 'Session friendly name' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SessionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthMfaTicket: t.procedure
    .input(Schema.toStandardSchemaV1(MFAResponseSchema))
    .output(Schema.toStandardSchemaV1(MFATicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthMfa: t.procedure.output(Schema.toStandardSchemaV1(MultiFactorStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthMfaRecovery: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthMfaRecovery: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthMfaMethods: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MFAMethodSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthMfaTotp: t.procedure.input(Schema.toStandardSchemaV1(MFAResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthMfaTotp: t.procedure
    .output(Schema.toStandardSchemaV1(ResponseTotpSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthMfaTotp: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
