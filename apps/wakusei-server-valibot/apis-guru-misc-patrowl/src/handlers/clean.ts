import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

export const getClean = os
  .route({
    method: 'GET',
    path: '/clean',
    tags: ['patrowl-engine'],
    summary: 'Clean all scans',
    description: 'Clean all current scans.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCleanScanId = os
  .route({
    method: 'GET',
    path: '/clean/{scanId}',
    tags: ['patrowl-engine'],
    summary: 'Clean scan',
    description: 'Clean scan identified by id.',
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
