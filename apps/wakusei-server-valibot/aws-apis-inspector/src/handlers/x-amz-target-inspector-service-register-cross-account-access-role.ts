import { os } from '@orpc/server'
import { RegisterCrossAccountAccessRoleRequestSchema } from '../components'

export const postXAmzTargetInspectorServiceRegisterCrossAccountAccessRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
    description:
      'Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments.',
    successDescription: 'Success',
  })
  .input(RegisterCrossAccountAccessRoleRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
