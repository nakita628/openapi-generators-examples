import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .array(ListEventTypesFilterSchema)
        .meta({
          description: 'The filters to use to return information by service or resource type.',
        })
        .exactOptional(),
    }),
  )
  .output(ListEventTypesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
