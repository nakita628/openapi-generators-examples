import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IPBlocklistResponseSchema } from '../components'

const t = initTRPC.create()

export const ipBlocklistRouter = t.router({
  getIpBlocklist: t.procedure
    .input(v.object({ ip: v.string(), 'vpn-lookup': v.optional(v.boolean(), false) }))
    .output(IPBlocklistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
