import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeCacheParameterGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheParameterGroups',
    description:
      'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheParameterGroupName: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeCacheParameterGroups'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheParameterGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheParameterGroups',
    description:
      'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeCacheParameterGroups'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
