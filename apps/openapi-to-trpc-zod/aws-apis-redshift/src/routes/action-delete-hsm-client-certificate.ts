import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteHsmClientCertificateRouter = t.router({
  getActionDeleteHsmClientCertificate: t.procedure
    .input(
      z.object({
        HsmClientCertificateIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteHsmClientCertificate: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
