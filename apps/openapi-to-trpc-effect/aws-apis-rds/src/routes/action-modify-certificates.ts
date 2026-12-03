import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyCertificatesRouter = t.router({
  getActionModifyCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CertificateIdentifier: Schema.optionalKey(Schema.String),
          RemoveCustomerOverride: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyCertificates'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCertificates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyCertificates'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
