import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnsubscribeResultSchema } from '../components'

const t = initTRPC.create()

export const unsubscribeRouter = t.router({
  postUnsubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
          TargetAddress: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 320, {
              expected: 'a string of at most 320 characters',
            }),
          ).annotate({
            description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnsubscribeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
