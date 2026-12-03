import { os } from '@orpc/server'
import * as v from 'valibot'
import { FindingsSchema } from '../components'

export const getGetfindingsScanId = os
  .route({
    method: 'GET',
    path: '/getfindings/{scanId}',
    tags: ['patrowl-engine'],
    summary: 'Get findings on finished scans',
    description: 'Get findings on finished scans.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      scanId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(FindingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
