import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  getCertificateType: t.procedure
    .input(z.object({ type: z.string(), expand: z.string().exactOptional() }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
