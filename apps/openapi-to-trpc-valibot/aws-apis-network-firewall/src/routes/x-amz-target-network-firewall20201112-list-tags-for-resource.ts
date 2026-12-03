import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, ResourceArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListTagsForResourceRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListTagsForResource: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceArn: v.intersect([
          ResourceArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
        ]),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
