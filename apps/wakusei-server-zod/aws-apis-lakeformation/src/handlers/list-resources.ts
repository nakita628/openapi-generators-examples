import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

export const postListResources = os
  .route({
    method: 'POST',
    path: '/ListResources',
    description: 'Lists the resources registered to be managed by the Data Catalog.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FilterConditionList: z
        .array(FilterConditionSchema)
        .min(1)
        .max(20)
        .meta({
          description:
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
        })
        .exactOptional(),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
