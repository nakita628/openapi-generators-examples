import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(SystemInstanceFiltersSchema).and(
        type('unknown').describe(
          '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
        ),
      ),
    }),
  )
  .output(SearchSystemInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
