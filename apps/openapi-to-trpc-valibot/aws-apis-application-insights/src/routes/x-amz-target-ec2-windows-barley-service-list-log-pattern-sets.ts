import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLogPatternSetsResponseSchema, ResourceGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListLogPatternSetsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the resource group.')),
        ]),
      }),
    )
    .output(ListLogPatternSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
