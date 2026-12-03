import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationSetAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeConfigurationSetRouter = t.router({
  getActionDescribeConfigurationSet: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        ConfigurationSetAttributeNames: z.array(ConfigurationSetAttributeSchema).exactOptional(),
        Action: z.literal('DescribeConfigurationSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeConfigurationSet: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeConfigurationSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
