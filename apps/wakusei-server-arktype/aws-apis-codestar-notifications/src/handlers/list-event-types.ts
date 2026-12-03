import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEventTypesFilterSchema, ListEventTypesResultSchema } from '../components'

export const postListEventTypes = os
  .route({
    method: 'POST',
    path: '/listEventTypes',
    description:
      'Returns information about the event types available for configuring notifications.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(ListEventTypesFilterSchema)
        .array()
        .describe('The filters to use to return information by service or resource type.'),
    }),
  )
  .output(ListEventTypesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
