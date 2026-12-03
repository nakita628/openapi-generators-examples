import { os } from '@orpc/server'
import { ThreeDS2ResultRequestSchema, ThreeDS2ResultResponseSchema } from '../components'

export const postRetrieve3ds2Result = os
  .route({
    method: 'POST',
    path: '/retrieve3ds2Result',
    tags: ['Payments'],
    summary: 'Get the 3DS2 authentication result',
    description: 'Retrieves the `threeDS2Result` after doing a 3D Secure 2 authentication only.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(ThreeDS2ResultRequestSchema)
  .output(ThreeDS2ResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
