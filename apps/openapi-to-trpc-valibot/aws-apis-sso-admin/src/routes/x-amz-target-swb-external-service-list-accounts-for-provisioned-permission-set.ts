import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
