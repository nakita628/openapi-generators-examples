import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListOpsItemEventsResponseSchema, OpsItemEventFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsItemEventsRouter = t.router({
  postXAmzTargetAmazonSSMListOpsItemEvents: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            OpsItemEventFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOpsItemEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
