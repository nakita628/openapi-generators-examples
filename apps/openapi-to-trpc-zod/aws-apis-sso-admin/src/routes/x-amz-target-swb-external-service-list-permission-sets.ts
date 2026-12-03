import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceArnSchema, ListPermissionSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListPermissionSetsRouter = t.router({
  postXAmzTargetSWBExternalServiceListPermissionSets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
