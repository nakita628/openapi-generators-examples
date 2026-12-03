import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSourceLocationsResponseSchema } from '../components'

const t = initTRPC.create()

export const sourceLocationsRouter = t.router({
  getSourceLocations: t.procedure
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
    .output(ListSourceLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
