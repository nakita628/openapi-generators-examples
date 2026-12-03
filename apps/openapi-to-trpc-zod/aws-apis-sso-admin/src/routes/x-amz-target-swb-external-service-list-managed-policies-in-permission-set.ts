import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstanceArnSchema,
  ListManagedPoliciesInPermissionSetResponseSchema,
  PermissionSetArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSet: t.procedure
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
                'The ARN of the <a>PermissionSet</a> whose managed policies will be listed.',
            }),
        ),
      }),
    )
    .output(ListManagedPoliciesInPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
