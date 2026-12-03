import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionImportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientVpnEndpointId: Schema.String,
          CertificateRevocationList: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ImportClientVpnClientCertificateRevocationList'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ImportClientVpnClientCertificateRevocationList'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
