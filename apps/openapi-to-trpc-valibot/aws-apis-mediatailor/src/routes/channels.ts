import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  getChannels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
