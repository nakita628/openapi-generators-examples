import { os } from '@orpc/server'
import { CreateImageBuilderRequestSchema, CreateImageBuilderResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateImageBuilder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
    description:
      '<p>Creates an image builder. An image builder is a virtual machine that is used to create an image.</p> <p>The initial state of the builder is <code>PENDING</code>. When it is ready, the state is <code>RUNNING</code>.</p>',
    successDescription: 'Success',
  })
  .input(CreateImageBuilderRequestSchema)
  .output(CreateImageBuilderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
