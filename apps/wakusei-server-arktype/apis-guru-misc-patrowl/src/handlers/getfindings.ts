import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      scanId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(FindingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
