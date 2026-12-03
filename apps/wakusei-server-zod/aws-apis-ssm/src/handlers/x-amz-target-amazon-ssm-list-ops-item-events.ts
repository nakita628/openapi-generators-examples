import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOpsItemEventsResponseSchema, OpsItemEventFiltersSchema } from '../components'

export const postXAmzTargetAmazonSSMListOpsItemEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
    description:
      'Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
