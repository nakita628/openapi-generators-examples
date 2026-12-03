import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeCacheEngineVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheEngineVersions',
    description: 'Returns a list of the available cache engines and their versions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Engine: v.optional(v.string()),
      EngineVersion: v.optional(v.string()),
      CacheParameterGroupFamily: v.optional(v.string()),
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
      DefaultOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeCacheEngineVersions'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheEngineVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheEngineVersions',
    description: 'Returns a list of the available cache engines and their versions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeCacheEngineVersions'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
