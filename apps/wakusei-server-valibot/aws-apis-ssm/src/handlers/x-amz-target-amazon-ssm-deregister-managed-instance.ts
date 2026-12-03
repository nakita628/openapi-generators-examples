import { os } from '@orpc/server'
import {
  DeregisterManagedInstanceRequestSchema,
  DeregisterManagedInstanceResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDeregisterManagedInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
    description:
      "Removes the server or virtual machine from the list of registered servers. You can reregister the node again at any time. If you don't plan to use Run Command on the server, we suggest uninstalling SSM Agent first.",
    successDescription: 'Success',
  })
  .input(DeregisterManagedInstanceRequestSchema)
  .output(DeregisterManagedInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
