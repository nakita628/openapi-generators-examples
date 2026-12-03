import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeDevicePolicyConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeDevicePolicyConfigurationRouter = t.router({
  postDescribeDevicePolicyConfiguration: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      }),
    )
    .output(DescribeDevicePolicyConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
