import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': CollectionsAliasesResponseSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
