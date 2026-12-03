import { os } from '@orpc/server'
import * as z from 'zod'
import { ListLocationsResponseSchema, LocationFiltersSchema } from '../components'

export const postXAmzTargetFmrsServiceListLocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.ListLocations',
    description:
      '<p>Returns a list of source and destination locations.</p> <p>If you have more locations than are returned in a response (that is, the response returns only a truncated list of your agents), the response contains a token that you can specify in your next request to fetch the next page of locations.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          LocationFiltersSchema,
          z
            .any()
            .meta({
              description:
                'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
