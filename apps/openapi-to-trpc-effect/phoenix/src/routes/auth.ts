import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthLogout: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthRefresh: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPasswordResetEmail: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPasswordReset: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLdapLogin: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
