import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRecipeRequestSchema, DescribeRecipeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeRecipeRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeRecipe: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRecipeRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRecipeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
