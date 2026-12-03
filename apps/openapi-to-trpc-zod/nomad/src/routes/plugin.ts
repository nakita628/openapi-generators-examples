import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CSIPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginRouter = t.router({
  getPluginCsiPluginID: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        pluginID: z.string(),
      }),
    )
    .output(z.array(CSIPluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
