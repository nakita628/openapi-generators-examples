import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CSIPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginRouter = t.router({
  getPluginCsiPluginID: t.procedure
    .input(
      v.object({
        region: v.optional(v.string()),
        namespace: v.optional(v.string()),
        wait: v.optional(v.string()),
        stale: v.optional(v.string()),
        prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        next_token: v.optional(v.string()),
        pluginID: v.string(),
      }),
    )
    .output(v.array(CSIPluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
