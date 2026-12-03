import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProxySchema } from '../components'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxy: t.procedure
    .input(
      z.object({
        Token: z.string().exactOptional(),
        Address: z.string().exactOptional(),
        Port: z.string().exactOptional(),
        Protocol: z.string().exactOptional(),
        AccessType: z.string().exactOptional(),
        ResponseTime: z.string().exactOptional(),
        IsSsl: z.string().exactOptional(),
        Uptime: z.string().exactOptional(),
        Country: z.string().exactOptional(),
        Continent: z.string().exactOptional(),
        Timezone: z.string().exactOptional(),
        LastTested: z.string().exactOptional(),
      }),
    )
    .output(ProxySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
