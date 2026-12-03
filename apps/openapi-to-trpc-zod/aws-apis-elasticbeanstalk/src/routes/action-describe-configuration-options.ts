import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationOptionsRouter = t.router({
  getActionDescribeConfigurationOptions: t.procedure
    .input(
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        SolutionStackName: z.string().exactOptional(),
        PlatformArn: z.string().exactOptional(),
        Options: z.array(OptionSpecificationSchema).exactOptional(),
        Action: z.literal('DescribeConfigurationOptions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('DescribeConfigurationOptions'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
