import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PluginListSchema } from '../components'

const t = initTRPC.create()

export const cartPluginListJsonRouter = t.router({
  getCartPluginListJson: t.procedure
    .input(
      v.object({
        store_key: v.optional(v.string()),
        store_id: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              all_plugins: v.pipe(v.number(), v.integer()),
              plugins: v.array(PluginListSchema),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
