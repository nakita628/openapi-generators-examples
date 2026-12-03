import { os } from '@orpc/server'
import * as v from 'valibot'
import { SdkTypeSchema, SdkTypesSchema } from '../components'

export const getSdktypesSdktypeId = os
  .route({
    method: 'GET',
    path: '/sdktypes/{sdktype_id}',
    description: 'Gets an SDK type.',
    successDescription: 'Success',
  })
  .input(v.object({ sdktype_id: v.string() }))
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
    v.object({
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(SdkTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
