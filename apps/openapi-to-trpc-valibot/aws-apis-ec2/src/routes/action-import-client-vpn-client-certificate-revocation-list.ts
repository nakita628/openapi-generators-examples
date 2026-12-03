import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionImportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        CertificateRevocationList: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ImportClientVpnClientCertificateRevocationList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      v.object({
        Action: v.literal('ImportClientVpnClientCertificateRevocationList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
