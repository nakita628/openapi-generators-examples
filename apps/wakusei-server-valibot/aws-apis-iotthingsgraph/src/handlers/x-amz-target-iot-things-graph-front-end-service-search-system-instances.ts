import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchSystemInstancesResponseSchema, SystemInstanceFiltersSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
    description: "Searches for system instances in the user's account.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.intersect([
          SystemInstanceFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchSystemInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
