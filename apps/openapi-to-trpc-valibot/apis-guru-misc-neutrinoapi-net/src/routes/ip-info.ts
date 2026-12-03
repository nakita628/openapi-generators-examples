import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IPInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const ipInfoRouter = t.router({
  getIpInfo: t.procedure
    .input(v.object({ ip: v.string(), 'reverse-lookup': v.optional(v.boolean(), false) }))
    .output(IPInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
