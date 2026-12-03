import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAuditStreamConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAuditStreamConfigurationRouter = t.router({
  postUpdateAuditStreamConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FleetArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The ARN of the fleet.' }),
          AuditStreamArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/),
            ).annotate({
              description:
                'The ARN of the Amazon Kinesis data stream that receives the audit events.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAuditStreamConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
