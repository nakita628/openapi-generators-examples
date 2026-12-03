import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, LaunchTemplateIdSchema, LaunchTemplateNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchTemplatesRouter = t.router({
  getActionDescribeLaunchTemplates: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        LaunchTemplateId: v.optional(v.array(v.intersect([LaunchTemplateIdSchema, v.any()]))),
        LaunchTemplateName: v.optional(v.array(v.intersect([LaunchTemplateNameSchema, v.any()]))),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200))),
        Action: v.literal('DescribeLaunchTemplates'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchTemplates: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeLaunchTemplates'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
