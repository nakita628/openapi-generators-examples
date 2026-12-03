import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRegisterPublisherRouter = t.router({
  getActionRegisterPublisher: t.procedure
    .input(
      v.object({
        AcceptTermsAndConditions: v.optional(v.boolean()),
        ConnectionArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        Action: v.literal('RegisterPublisher'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterPublisher: t.procedure
    .input(v.object({ Action: v.literal('RegisterPublisher'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
