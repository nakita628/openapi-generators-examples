import { os } from '@orpc/server'
import { CreateHsmRequestSchema, CreateHsmResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceCreateHsm = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.CreateHsm',
    description:
      'Creates a new hardware security module (HSM) in the specified AWS CloudHSM cluster.',
    successDescription: 'Success',
  })
  .input(CreateHsmRequestSchema)
  .output(CreateHsmResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
