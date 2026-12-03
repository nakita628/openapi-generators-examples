import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstanceArnSchema,
  ListPermissionSetProvisioningStatusResponseSchema,
  OperationStatusFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatus: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
