import { os } from '@orpc/server'
import * as z from 'zod'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

export const getSdktypesSdktypeId = os
  .route({
    method: 'GET',
    path: '/sdktypes/{sdktype_id}',
    description: 'Gets an SDK type.',
    successDescription: 'Success',
  })
  .input(z.object({ sdktype_id: z.string() }))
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
    z.object({
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(SdkTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
