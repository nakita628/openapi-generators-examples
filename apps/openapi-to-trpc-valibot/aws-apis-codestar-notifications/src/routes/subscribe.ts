import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubscribeResultSchema, TargetAddressSchema, TargetTypeSchema } from '../components'

const t = initTRPC.create()

export const subscribeRouter = t.router({
  postSubscribe: t.procedure
    .input(
      v.object({
        Arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the notification rule for which you want to create the association.',
          ),
        ),
        Target: v.pipe(
          v.partial(
            v.object({
              TargetType: v.intersect([
                TargetTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The target type. Can be an Chatbot topic or Chatbot client.</p> <ul> <li> <p>Chatbot topics are specified as <code>SNS</code>.</p> </li> <li> <p>Chatbot clients are specified as <code>AWSChatbotSlack</code>.</p> </li> </ul>',
                  ),
                ),
              ]),
              TargetAddress: v.intersect([
                TargetAddressSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the Chatbot topic or Chatbot client.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Information about the Chatbot topics or Chatbot clients associated with a notification rule.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w:\/-]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
            ),
          ),
        ),
      }),
    )
    .output(SubscribeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
