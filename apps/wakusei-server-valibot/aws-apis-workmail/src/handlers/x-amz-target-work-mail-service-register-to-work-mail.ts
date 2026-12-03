import { os } from '@orpc/server'
import { RegisterToWorkMailRequestSchema, RegisterToWorkMailResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceRegisterToWorkMail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.RegisterToWorkMail',
    description:
      '<p>Registers an existing and disabled user, group, or resource for WorkMail use by associating a mailbox and calendaring capabilities. It performs no change if the user, group, or resource is enabled and fails if the user, group, or resource is deleted. This operation results in the accumulation of costs. For more information, see <a href="https://aws.amazon.com/workmail/pricing">Pricing</a>. The equivalent console functionality for this operation is <i>Enable</i>.</p> <p>Users can either be created by calling the <a>CreateUser</a> API operation or they can be synchronized from your directory. For more information, see <a>DeregisterFromWorkMail</a>.</p>',
    successDescription: 'Success',
  })
  .input(RegisterToWorkMailRequestSchema)
  .output(RegisterToWorkMailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
