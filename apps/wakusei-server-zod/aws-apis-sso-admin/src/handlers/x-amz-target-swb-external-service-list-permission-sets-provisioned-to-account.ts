import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InstanceArn: z.intersection(
        InstanceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      ),
      AccountId: z.intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the AWS account from which to list the assignments.',
          }),
      ),
      ProvisioningStatus: z
        .intersection(
          ProvisioningStatusSchema,
          z
            .any()
            .meta({
              description: 'The status object for the permission set provisioning operation.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPermissionSetsProvisionedToAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
