import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  getCertificateType: t.procedure
    .input(v.object({ type: v.string(), expand: v.optional(v.string()) }))
    .output(CertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
