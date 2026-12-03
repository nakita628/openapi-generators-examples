import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfirmTopicRuleDestinationResponseSchema } from '../components'

const t = initTRPC.create()

export const confirmdestinationRouter = t.router({
  getConfirmdestinationConfirmationToken: t.procedure
    .input(
      v.object({
        confirmationToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    )
    .output(ConfirmTopicRuleDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
