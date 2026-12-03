import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigurationSetAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationSetRouter = t.router({
  getActionDescribeConfigurationSet: t.procedure
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        ConfigurationSetAttributeNames: v.optional(v.array(ConfigurationSetAttributeSchema)),
        Action: v.literal('DescribeConfigurationSet'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationSet: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeConfigurationSet'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
