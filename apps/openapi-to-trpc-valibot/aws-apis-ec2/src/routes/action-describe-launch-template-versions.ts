import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchTemplateVersionsRouter = t.router({
  getActionDescribeLaunchTemplateVersions: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        LaunchTemplateId: v.optional(v.string()),
        LaunchTemplateName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
            v.minCodePoints(3),
            v.maxCodePoints(128),
          ),
        ),
        LaunchTemplateVersion: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        MinVersion: v.optional(v.string()),
        MaxVersion: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer())),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        ResolveAlias: v.optional(v.boolean()),
        Action: v.literal('DescribeLaunchTemplateVersions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchTemplateVersions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeLaunchTemplateVersions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
