import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

export const getStopScanId = os
  .route({
    method: 'GET',
    path: '/stop/{scanId}',
    tags: ['patrowl-engine'],
    summary: 'Stop a scan',
    description: 'Stop a scan identified by id.',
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
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
