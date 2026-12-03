import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PluginListSchema } from '../components'

const t = initTRPC.create()

export const cartPluginListJsonRouter = t.router({
  getCartPluginListJson: t.procedure
    .input(
      z.object({
        store_key: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            all_plugins: z.int().exactOptional(),
            plugins: z.array(PluginListSchema).exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
