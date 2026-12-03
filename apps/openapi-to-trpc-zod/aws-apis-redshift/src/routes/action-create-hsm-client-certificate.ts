import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateHsmClientCertificateRouter = t.router({
  getActionCreateHsmClientCertificate: t.procedure
    .input(
      z.object({
        HsmClientCertificateIdentifier: z.string().max(2147483647),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateHsmClientCertificate: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
