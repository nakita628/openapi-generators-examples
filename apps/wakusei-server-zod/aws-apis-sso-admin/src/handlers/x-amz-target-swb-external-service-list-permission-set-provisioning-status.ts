import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InstanceArnSchema,
  ListPermissionSetProvisioningStatusResponseSchema,
  OperationStatusFilterSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    description:
      'Lists the status of the permission set provisioning requests for a specified IAM Identity Center instance.',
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
      Filter: z
        .intersection(
          OperationStatusFilterSchema,
          z.any().meta({ description: 'Filters results based on the passed attribute value.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPermissionSetProvisioningStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
