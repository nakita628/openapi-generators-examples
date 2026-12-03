import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetMembershipDatasourcesResponseSchema, GraphArnSchema } from '../components'

const t = initTRPC.create()

export const membershipRouter = t.router({
  postMembershipDatasourcesGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArns: Schema.Array(GraphArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'The ARN of the behavior graph.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetMembershipDatasourcesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembershipRemoval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({
            description:
              "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
