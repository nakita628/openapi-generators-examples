import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionExportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionExportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ExportClientVpnClientCertificateRevocationList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      v.object({
        Action: v.literal('ExportClientVpnClientCertificateRevocationList'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
