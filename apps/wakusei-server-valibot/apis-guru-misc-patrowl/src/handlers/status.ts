import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['patrowl-engine'],
    summary: 'Status on all scans',
    description: 'Status all current scans.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusScanId = os
  .route({
    method: 'GET',
    path: '/status/{scanId}',
    tags: ['patrowl-engine'],
    summary: 'Status of a scan',
    description: 'Status of a scan identified by id.',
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
