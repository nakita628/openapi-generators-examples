import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeCompanyNetworkConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeCompanyNetworkConfigurationRouter = t.router({
  postDescribeCompanyNetworkConfiguration: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      }),
    )
    .output(DescribeCompanyNetworkConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
