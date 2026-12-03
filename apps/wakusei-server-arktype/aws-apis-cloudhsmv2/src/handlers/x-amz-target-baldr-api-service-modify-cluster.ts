import { os } from '@orpc/server'
import { ModifyClusterRequestSchema, ModifyClusterResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceModifyCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.ModifyCluster',
    description: 'Modifies AWS CloudHSM cluster.',
    successDescription: 'Success',
  })
  .input(ModifyClusterRequestSchema)
  .output(ModifyClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
