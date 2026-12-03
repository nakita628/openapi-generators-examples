import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateAuditStreamConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAuditStreamConfigurationRouter = t.router({
  postUpdateAuditStreamConfiguration: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        AuditStreamArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)),
            v.description(
              'The ARN of the Amazon Kinesis data stream that receives the audit events.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateAuditStreamConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
