import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const invitationRouter = t.router({
  putInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({
            description:
              '<p>The ARN of the behavior graph that the member account is accepting the invitation for.</p> <p>The member account status in the behavior graph must be <code>INVITED</code>.</p>',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitationRemoval: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GraphArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/,
            ),
          ).annotate({
            description:
              "<p>The ARN of the behavior graph to reject the invitation to.</p> <p>The member account's current member status in the behavior graph must be <code>INVITED</code>.</p>",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
