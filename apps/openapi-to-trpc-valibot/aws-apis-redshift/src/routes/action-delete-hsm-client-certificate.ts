import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteHsmClientCertificateRouter = t.router({
  getActionDeleteHsmClientCertificate: t.procedure
    .input(
      v.object({
        HsmClientCertificateIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteHsmClientCertificate'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteHsmClientCertificate: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteHsmClientCertificate'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
