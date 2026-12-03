import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
