import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ImageIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImagesRouter = t.router({
  getActionDescribeImages: t.procedure
    .input(
      v.object({
        ExecutableBy: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ImageId: v.optional(v.array(v.intersect([ImageIdSchema, v.any()]))),
        Owner: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        IncludeDeprecated: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeImages'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImages: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeImages'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
