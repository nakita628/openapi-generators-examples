import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfirmTopicRuleDestinationResponseSchema } from '../components'

const t = initTRPC.create()

export const confirmdestinationRouter = t.router({
  getConfirmdestinationConfirmationToken: t.procedure
    .input(z.object({ confirmationToken: z.string().min(1).max(2048) }))
    .output(ConfirmTopicRuleDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
