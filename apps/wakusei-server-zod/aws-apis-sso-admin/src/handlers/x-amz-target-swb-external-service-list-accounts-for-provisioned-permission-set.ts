import { os } from '@orpc/server'
import * as z from 'zod'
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
      PermissionSetArn: z.intersection(
        PermissionSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the <a>PermissionSet</a> from which the associated AWS accounts will be listed.',
          }),
      ),
      ProvisioningStatus: z
        .intersection(
          ProvisioningStatusSchema,
          z
            .any()
            .meta({ description: 'The permission set provisioning status for an AWS account.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAccountsForProvisionedPermissionSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
