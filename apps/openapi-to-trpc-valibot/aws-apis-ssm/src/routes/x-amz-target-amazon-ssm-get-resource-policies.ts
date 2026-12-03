import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesResponseSchema, ResourceArnStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetResourcePoliciesRouter = t.router({
  postXAmzTargetAmazonSSMGetResourcePolicies: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceArn: v.intersect([
          ResourceArnStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
            ),
          ),
        ]),
      }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
