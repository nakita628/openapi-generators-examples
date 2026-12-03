import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.array(ListEventTypesFilterSchema),
          v.description('The filters to use to return information by service or resource type.'),
        ),
      ),
    }),
  )
  .output(ListEventTypesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
