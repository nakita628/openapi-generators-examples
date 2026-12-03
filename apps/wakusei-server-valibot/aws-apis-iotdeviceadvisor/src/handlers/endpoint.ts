import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetEndpointResponseSchema } from '../components'

export const getEndpoint = os
  .route({
    method: 'GET',
    path: '/endpoint',
    description: 'Gets information about an Device Advisor endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      thingArn: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
      certificateArn: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
    }),
  )
  .output(GetEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
