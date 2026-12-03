import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstanceArnSchema,
  ListAccountsForProvisionedPermissionSetResponseSchema,
  PermissionSetArnSchema,
  ProvisioningStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSet: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
