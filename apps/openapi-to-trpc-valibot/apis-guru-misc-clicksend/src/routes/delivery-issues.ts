import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const deliveryIssuesRouter = t.router({
  getDeliveryIssues: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeliveryIssues: t.procedure
    .input(
      v.pipe(
        v.object({
          client_comments: v.optional(v.pipe(v.string(), v.description("The user's comments."))),
          description: v.pipe(v.string(), v.description('The description of the message.')),
          email_address: v.pipe(v.string(), v.description("The user's email address.")),
          message_id: v.pipe(v.string(), v.description('The message id of the message.')),
          type: v.pipe(
            v.string(),
            v.description(
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              client_comments: 'test',
              description: 'This is a test',
              email_address: 'john_doe@user.com',
              message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
              type: 'SMS',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
