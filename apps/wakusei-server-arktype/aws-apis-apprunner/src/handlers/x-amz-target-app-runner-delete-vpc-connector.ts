import { os } from '@orpc/server'
import { DeleteVpcConnectorRequestSchema, DeleteVpcConnectorResponseSchema } from '../components'

export const postXAmzTargetAppRunnerDeleteVpcConnector = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DeleteVpcConnector',
    description:
      "Delete an App Runner VPC connector resource. You can't delete a connector that's used by one or more App Runner services.",
    successDescription: 'Success',
  })
  .input(DeleteVpcConnectorRequestSchema)
  .output(DeleteVpcConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
