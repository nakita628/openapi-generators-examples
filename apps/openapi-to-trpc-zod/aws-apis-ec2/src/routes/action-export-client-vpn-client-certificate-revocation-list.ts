import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionExportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionExportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ExportClientVpnClientCertificateRevocationList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      z.object({
        Action: z.literal('ExportClientVpnClientCertificateRevocationList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
