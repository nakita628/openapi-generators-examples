import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PluginCollectionSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
      }),
    )
    .output(PluginCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
