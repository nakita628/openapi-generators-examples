import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InstanceArnSchema,
  ListAccountAssignmentCreationStatusResponseSchema,
  OperationStatusFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatus: t.procedure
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
        Filter: v.optional(
          v.intersect([
            OperationStatusFilterSchema,
            v.pipe(v.any(), v.description('Filters results based on the passed attribute value.')),
          ]),
        ),
      }),
    )
    .output(ListAccountAssignmentCreationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
