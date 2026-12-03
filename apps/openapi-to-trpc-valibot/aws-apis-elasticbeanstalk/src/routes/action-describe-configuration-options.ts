import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationOptionsRouter = t.router({
  getActionDescribeConfigurationOptions: t.procedure
    .input(
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        TemplateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        Options: v.optional(v.array(OptionSpecificationSchema)),
        Action: v.literal('DescribeConfigurationOptions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeConfigurationOptions'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
