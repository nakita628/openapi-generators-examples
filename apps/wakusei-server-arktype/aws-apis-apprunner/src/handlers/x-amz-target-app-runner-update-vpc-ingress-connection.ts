import { os } from '@orpc/server'
import {
  UpdateVpcIngressConnectionRequestSchema,
  UpdateVpcIngressConnectionResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerUpdateVpcIngressConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
    description:
      '<p>Update an existing App Runner VPC Ingress Connection resource. The VPC Ingress Connection must be in one of the following states to be updated:</p> <ul> <li> <p> AVAILABLE </p> </li> <li> <p> FAILED_CREATION </p> </li> <li> <p> FAILED_UPDATE </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(UpdateVpcIngressConnectionRequestSchema)
  .output(UpdateVpcIngressConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
