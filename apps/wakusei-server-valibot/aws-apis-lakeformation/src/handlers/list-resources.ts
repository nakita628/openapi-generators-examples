import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterConditionSchema, ListResourcesResponseSchema } from '../components'

export const postListResources = os
  .route({
    method: 'POST',
    path: '/ListResources',
    description: 'Lists the resources registered to be managed by the Data Catalog.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FilterConditionList: v.optional(
        v.pipe(
          v.pipe(v.array(FilterConditionSchema), v.minLength(1), v.maxLength(20)),
          v.description(
            'Any applicable row-level and/or column-level filtering conditions for the resources.',
          ),
        ),
      ),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
