import { os } from '@orpc/server'
import { ThreeDSAvailabilityRequestSchema, ThreeDSAvailabilityResponseSchema } from '../components'

export const postGet3dsAvailability = os
  .route({
    method: 'POST',
    path: '/get3dsAvailability',
    tags: ['General'],
    summary: 'Check if 3D Secure is available',
    description:
      'Verifies whether 3D Secure is available for the specified BIN or card brand. For 3D Secure 2, this endpoint also returns device fingerprinting keys.\n\nFor more information, refer to [3D Secure 2](https://docs.adyen.com/online-payments/3d-secure/native-3ds2).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(ThreeDSAvailabilityRequestSchema)
  .output(ThreeDSAvailabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
