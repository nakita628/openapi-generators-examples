import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      scanId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
