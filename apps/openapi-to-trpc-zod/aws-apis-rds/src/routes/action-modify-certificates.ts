import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyCertificatesRouter = t.router({
  getActionModifyCertificates: t.procedure
    .input(
      z.object({
        CertificateIdentifier: z.string().exactOptional(),
        RemoveCustomerOverride: z.boolean().exactOptional(),
        Action: z.literal('ModifyCertificates'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCertificates: t.procedure
    .input(z.object({ Action: z.literal('ModifyCertificates'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
