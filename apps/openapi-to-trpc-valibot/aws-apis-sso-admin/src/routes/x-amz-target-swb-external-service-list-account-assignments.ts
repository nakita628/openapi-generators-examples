import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InstanceArnSchema,
  ListAccountAssignmentsResponseSchema,
  PermissionSetArnSchema,
  TargetIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListAccountAssignmentsRouter = t.router({
  postXAmzTargetSWBExternalServiceListAccountAssignments: t.procedure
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
          TargetIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the AWS account from which to list the assignments.'),
          ),
        ]),
        PermissionSetArn: v.intersect([
          PermissionSetArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the permission set from which to list assignments.'),
          ),
        ]),
      }),
    )
    .output(ListAccountAssignmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
