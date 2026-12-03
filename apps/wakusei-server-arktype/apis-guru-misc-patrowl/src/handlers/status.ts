import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
