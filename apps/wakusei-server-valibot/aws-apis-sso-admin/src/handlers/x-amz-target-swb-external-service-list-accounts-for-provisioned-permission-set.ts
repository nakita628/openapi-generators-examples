import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InstanceArn: v.intersect([
        InstanceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          ),
        ),
      ]),
      PermissionSetArn: v.intersect([
        PermissionSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
          ),
        ),
      ]),
      ProvisioningStatus: v.optional(
        v.intersect([
          ProvisioningStatusSchema,
          v.pipe(
            v.any(),
            v.description('The permission set provisioning status for an AWS account.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListAccountsForProvisionedPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
