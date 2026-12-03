import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPlaybackConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const playbackConfigurationsRouter = t.router({
  getPlaybackConfigurations: t.procedure
    .input(
      z.object({
        MaxResults: z.int().min(1).max(100).exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPlaybackConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
