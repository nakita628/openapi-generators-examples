import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      scanId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
