import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, LaunchTemplateIdSchema, LaunchTemplateNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchTemplatesRouter = t.router({
  getActionDescribeLaunchTemplates: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        LaunchTemplateId: z.array(z.intersection(LaunchTemplateIdSchema, z.any())).exactOptional(),
        LaunchTemplateName: z
          .array(z.intersection(LaunchTemplateNameSchema, z.any()))
          .exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(200).exactOptional(),
        Action: z.literal('DescribeLaunchTemplates'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchTemplates: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeLaunchTemplates'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
