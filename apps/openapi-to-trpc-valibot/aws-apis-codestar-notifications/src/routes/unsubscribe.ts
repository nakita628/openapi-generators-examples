import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UnsubscribeResultSchema } from '../components'

const t = initTRPC.create()

export const unsubscribeRouter = t.router({
  postUnsubscribe: t.procedure
    .input(
      v.object({
        Arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ),
          v.description('The Amazon Resource Name (ARN) of the notification rule.'),
        ),
        TargetAddress: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(320)),
          v.description('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
        ),
      }),
    )
    .output(UnsubscribeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
