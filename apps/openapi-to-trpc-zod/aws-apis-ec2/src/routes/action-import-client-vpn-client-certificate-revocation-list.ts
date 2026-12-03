import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionImportClientVpnClientCertificateRevocationListRouter = t.router({
  getActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        CertificateRevocationList: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ImportClientVpnClientCertificateRevocationList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionImportClientVpnClientCertificateRevocationList: t.procedure
    .input(
      z.object({
        Action: z.literal('ImportClientVpnClientCertificateRevocationList'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
