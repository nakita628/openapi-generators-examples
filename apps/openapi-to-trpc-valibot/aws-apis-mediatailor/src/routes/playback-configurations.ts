import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListPlaybackConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const playbackConfigurationsRouter = t.router({
  getPlaybackConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListPlaybackConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
