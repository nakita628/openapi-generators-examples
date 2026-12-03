import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PluginCollectionSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(PluginCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
