import { os } from '@orpc/server'
import { type } from 'arktype'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

export const getSdktypesSdktypeId = os
  .route({
    method: 'GET',
    path: '/sdktypes/{sdktype_id}',
    description: 'Gets an SDK type.',
    successDescription: 'Success',
  })
  .input(type({ sdktype_id: type('string') }))
  .output(SdkTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSdktypes = os
  .route({
    method: 'GET',
    path: '/sdktypes',
    description: 'Gets SDK types',
    successDescription: 'Success',
  })
  .input(
    type({
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SdkTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
