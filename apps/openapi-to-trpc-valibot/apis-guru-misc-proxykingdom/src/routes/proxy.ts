import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProxySchema } from '../components'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxy: t.procedure
    .input(
      v.partial(
        v.object({
          Token: v.string(),
          Address: v.string(),
          Port: v.string(),
          Protocol: v.string(),
          AccessType: v.string(),
          ResponseTime: v.string(),
          IsSsl: v.string(),
          Uptime: v.string(),
          Country: v.string(),
          Continent: v.string(),
          Timezone: v.string(),
          LastTested: v.string(),
        }),
      ),
    )
    .output(ProxySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
