import { os } from '@orpc/server'
import { type } from 'arktype'
import { IdSchema } from '../components'

export const getUtilsConvertLegacyIdId = os
  .route({
    method: 'GET',
    path: '/utils/convert-legacy-id/{id}',
    tags: ['Util'],
    summary: 'Convert legacy ID to v3 ID.',
    description: 'Retrieves the API v3 ID.',
    successDescription: 'Success response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(IdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
