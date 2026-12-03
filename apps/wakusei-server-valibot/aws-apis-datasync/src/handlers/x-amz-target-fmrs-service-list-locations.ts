import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          LocationFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
