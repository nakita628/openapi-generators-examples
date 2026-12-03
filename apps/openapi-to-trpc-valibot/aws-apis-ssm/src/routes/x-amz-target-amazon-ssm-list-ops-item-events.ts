import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOpsItemEventsResponseSchema, OpsItemEventFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsItemEventsRouter = t.router({
  postXAmzTargetAmazonSSMListOpsItemEvents: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            OpsItemEventFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListOpsItemEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
