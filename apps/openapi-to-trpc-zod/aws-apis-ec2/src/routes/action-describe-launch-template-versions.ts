import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeLaunchTemplateVersionsRouter = t.router({
  getActionDescribeLaunchTemplateVersions: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        LaunchTemplateId: z.string().exactOptional(),
        LaunchTemplateName: z
          .string()
          .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
          .min(3)
          .max(128)
          .exactOptional(),
        LaunchTemplateVersion: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        MinVersion: z.string().exactOptional(),
        MaxVersion: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ResolveAlias: z.boolean().exactOptional(),
        Action: z.literal('DescribeLaunchTemplateVersions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeLaunchTemplateVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeLaunchTemplateVersions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
