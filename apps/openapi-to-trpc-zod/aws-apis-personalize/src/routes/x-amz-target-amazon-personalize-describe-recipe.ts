import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRecipeRequestSchema, DescribeRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeRecipeRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeRecipe: t.procedure
    .input(DescribeRecipeRequestSchema)
    .output(DescribeRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
