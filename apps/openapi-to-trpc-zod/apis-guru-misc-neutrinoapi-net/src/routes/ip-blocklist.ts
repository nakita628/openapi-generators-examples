import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IPBlocklistResponseSchema } from '../components'

const t = initTRPC.create()

export const ipBlocklistRouter = t.router({
  getIpBlocklist: t.procedure
    .input(z.object({ ip: z.string(), 'vpn-lookup': z.boolean().default(false).exactOptional() }))
    .output(IPBlocklistResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
