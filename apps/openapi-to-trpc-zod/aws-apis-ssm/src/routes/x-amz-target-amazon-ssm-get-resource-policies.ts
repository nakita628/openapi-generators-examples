import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetResourcePoliciesResponseSchema, ResourceArnStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetResourcePoliciesRouter = t.router({
  postXAmzTargetAmazonSSMGetResourcePolicies: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          ResourceArnStringSchema,
          z
            .any()
            .meta({
              description:
                'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
            }),
        ),
      }),
    )
    .output(GetResourcePoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
