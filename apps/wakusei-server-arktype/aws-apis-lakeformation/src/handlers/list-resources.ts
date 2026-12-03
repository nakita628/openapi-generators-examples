import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

export const postListResources = os
  .route({
    method: 'POST',
    path: '/ListResources',
    description: 'Lists the resources registered to be managed by the Data Catalog.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'FilterConditionList?': type(type(FilterConditionSchema).array())
        .and(type('1 <= unknown[] <= 20'))
        .describe(
          'Any applicable row-level and/or column-level filtering conditions for the resources.',
        ),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
