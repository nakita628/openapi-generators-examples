import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SenderIDSchema, SenderIdRequestSchema } from '../components'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure
    .output(v.partial(v.object({ result: v.array(SenderIDSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSenders: t.procedure
    .input(
      v.pipe(
        v.intersect([
          SenderIdRequestSchema,
          v.pipe(
            v.looseObject({
              from: v.optional(
                v.pipe(
                  v.looseObject({}),
                  v.check((input) => ['email'].every((key) => key in input)),
                ),
              ),
              reply_to: v.optional(
                v.pipe(
                  v.looseObject({}),
                  v.check((input) => ['email'].every((key) => key in input)),
                ),
              ),
            }),
            v.check((input) =>
              ['nickname', 'address', 'city', 'country'].every((key) => key in input),
            ),
          ),
        ]),
        v.metadata({
          examples: [
            {
              address: '123 Elm St.',
              address_2: 'Apt. 456',
              city: 'Denver',
              country: 'United States',
              from: { email: 'from@example.com', name: 'Example INC' },
              nickname: 'My Sender ID',
              reply_to: { email: 'replyto@example.com', name: 'Example INC' },
              state: 'Colorado',
              zip: '80202',
            },
          ],
        }),
      ),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderId: t.procedure
    .input(v.object({ sender_id: v.pipe(v.number(), v.integer()) }))
    .output(SenderIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(v.object({ sender_id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSendersSenderId: t.procedure
    .input(
      v.object({
        sender_id: v.pipe(v.number(), v.integer()),
        address: v.optional(
          v.pipe(v.string(), v.description('The physical address of the sender identity.')),
        ),
        address_2: v.optional(
          v.pipe(v.string(), v.description('Additional sender identity address information.')),
        ),
        city: v.optional(v.pipe(v.string(), v.description('The city of the sender identity.'))),
        country: v.optional(
          v.pipe(v.string(), v.description('The country of the sender identity.')),
        ),
        from: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('The email address from which your recipient will receive emails.'),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The name appended to the from email field. Typically your name or company name.',
                ),
              ),
            }),
          ),
        ),
        nickname: v.optional(
          v.pipe(
            v.string(),
            v.description('A nickname for the sender identity. Not used for sending.'),
          ),
        ),
        reply_to: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('The email address to which your recipient will reply.'),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The name appended to the reply to email field. Typically your name or company name.',
                ),
              ),
            }),
          ),
        ),
        state: v.optional(v.pipe(v.string(), v.description('The state of the sender identity.'))),
        zip: v.optional(v.pipe(v.string(), v.description('The zipcode of the sender identity.'))),
      }),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersSenderIdResendVerification: t.procedure
    .input(v.object({ sender_id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
