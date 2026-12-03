import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .intersection(
          SystemInstanceFiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchSystemInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
