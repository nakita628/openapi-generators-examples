import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
