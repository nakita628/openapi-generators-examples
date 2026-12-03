import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ImageIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeImagesRouter = t.router({
  getActionDescribeImages: t.procedure
    .input(
      z.object({
        ExecutableBy: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        ImageId: z.array(z.intersection(ImageIdSchema, z.any())).exactOptional(),
        Owner: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        IncludeDeprecated: z.boolean().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        MaxResults: z.int().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeImages'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeImages: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeImages'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
