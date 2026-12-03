import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceArnSchema, ListPermissionSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListPermissionSetsRouter = t.router({
  postXAmzTargetSWBExternalServiceListPermissionSets: t.procedure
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
      }),
    )
    .output(ListPermissionSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
