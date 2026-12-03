import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeAuditStreamConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeAuditStreamConfigurationRouter = t.router({
  postDescribeAuditStreamConfiguration: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      }),
    )
    .output(DescribeAuditStreamConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
