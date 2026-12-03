import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateAuditStreamConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAuditStreamConfigurationRouter = t.router({
  postUpdateAuditStreamConfiguration: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        AuditStreamArn: z
          .string()
          .regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)
          .meta({
            description:
              'The ARN of the Amazon Kinesis data stream that receives the audit events.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAuditStreamConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
