import { os } from '@orpc/server'
import {
  DeleteVpcIngressConnectionRequestSchema,
  DeleteVpcIngressConnectionResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDeleteVpcIngressConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
    description:
      "<p>Delete an App Runner VPC Ingress Connection resource that's associated with an App Runner service. The VPC Ingress Connection must be in one of the following states to be deleted: </p> <ul> <li> <p> <code>AVAILABLE</code> </p> </li> <li> <p> <code>FAILED_CREATION</code> </p> </li> <li> <p> <code>FAILED_UPDATE</code> </p> </li> <li> <p> <code>FAILED_DELETION</code> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(DeleteVpcIngressConnectionRequestSchema)
  .output(DeleteVpcIngressConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
