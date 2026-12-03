import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InstanceArnSchema,
  ListAccountsForProvisionedPermissionSetResponseSchema,
  PermissionSetArnSchema,
  ProvisioningStatusSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    description: 'Lists all the AWS accounts where the specified permission set is provisioned.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InstanceArn: type(InstanceArnSchema).and(
        type('unknown').describe(
          'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
        ),
      ),
      PermissionSetArn: type(PermissionSetArnSchema).and(
        type('unknown').describe(
          'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
        ),
      ),
      'ProvisioningStatus?': type(ProvisioningStatusSchema).and(
        type('unknown').describe('The permission set provisioning status for an AWS account.'),
      ),
    }),
  )
  .output(ListAccountsForProvisionedPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
