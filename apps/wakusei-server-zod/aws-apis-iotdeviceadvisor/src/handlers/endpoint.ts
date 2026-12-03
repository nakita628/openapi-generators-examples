import { os } from '@orpc/server'
import * as z from 'zod'
import { GetEndpointResponseSchema } from '../components'

export const getEndpoint = os
  .route({
    method: 'GET',
    path: '/endpoint',
    description: 'Gets information about an Device Advisor endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingArn: z.string().min(20).max(2048).exactOptional(),
      certificateArn: z.string().min(20).max(2048).exactOptional(),
    }),
  )
  .output(GetEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
