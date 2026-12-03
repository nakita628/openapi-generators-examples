import { os } from '@orpc/server'
import {
  CreateVpcIngressConnectionRequestSchema,
  CreateVpcIngressConnectionResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerCreateVpcIngressConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.CreateVpcIngressConnection',
    description:
      'Create an App Runner VPC Ingress Connection resource. App Runner requires this resource when you want to associate your App Runner service with an Amazon VPC endpoint.',
    successDescription: 'Success',
  })
  .input(CreateVpcIngressConnectionRequestSchema)
  .output(CreateVpcIngressConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
