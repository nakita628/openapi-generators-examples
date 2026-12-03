import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionsAliasesResponseSchema, UsageSchema } from '../components'

export const getAliases = os
  .route({
    method: 'GET',
    path: '/aliases',
    tags: ['Aliases'],
    summary: 'List collections aliases',
    description: 'Get list of all existing collections aliases',
    successDescription: 'successful operation',
  })
  .output(
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(CollectionsAliasesResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
