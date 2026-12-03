import { os } from '@orpc/server'
import * as z from 'zod'
import { InstanceArnSchema, ListPermissionSetsResponseSchema } from '../components'

export const postXAmzTargetSWBExternalServiceListPermissionSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListPermissionSets',
    description: 'Lists the <a>PermissionSet</a>s in an IAM Identity Center instance.',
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
    }),
  )
  .output(ListPermissionSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
