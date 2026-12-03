import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  InstanceArnSchema,
  ListPermissionSetsProvisionedToAccountResponseSchema,
  ProvisioningStatusSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    description: 'Lists all the permission sets that are provisioned to a specified AWS account.',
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
      AccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the AWS account from which to list the assignments.'),
        ),
      ]),
      ProvisioningStatus: v.optional(
        v.intersect([
          ProvisioningStatusSchema,
          v.pipe(
            v.any(),
            v.description('The status object for the permission set provisioning operation.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListPermissionSetsProvisionedToAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
