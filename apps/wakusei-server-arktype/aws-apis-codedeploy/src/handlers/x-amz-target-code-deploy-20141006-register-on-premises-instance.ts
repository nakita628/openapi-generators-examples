import { os } from '@orpc/server'
import { RegisterOnPremisesInstanceInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
    description:
      '<p>Registers an on-premises instance.</p> <note> <p>Only one IAM ARN (an IAM session ARN or IAM user ARN) is supported in the request. You cannot use both.</p> </note>',
    successDescription: 'Success',
  })
  .input(RegisterOnPremisesInstanceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
