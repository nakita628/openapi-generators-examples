import { os } from '@orpc/server'
import {
  CreateAccountAssignmentRequestSchema,
  CreateAccountAssignmentResponseSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceCreateAccountAssignment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
    description:
      '<p>Assigns access to a principal for a specified AWS account using a specified permission set.</p> <note> <p>The term <i>principal</i> here refers to a user or group that is defined in IAM Identity Center.</p> </note> <note> <p>As part of a successful <code>CreateAccountAssignment</code> call, the specified permission set will automatically be provisioned to the account in the form of an IAM policy. That policy is attached to the IAM role created in IAM Identity Center. If the permission set is subsequently updated, the corresponding IAM policies attached to roles in your accounts will not be updated automatically. In this case, you must call <code> <a>ProvisionPermissionSet</a> </code> to make these updates.</p> </note> <note> <p> After a successful response, call <code>DescribeAccountAssignmentCreationStatus</code> to describe the status of an assignment creation request. </p> </note>',
    successDescription: 'Success',
  })
  .input(CreateAccountAssignmentRequestSchema)
  .output(CreateAccountAssignmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
