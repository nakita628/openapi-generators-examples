import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const sendFeedbackRouter = t.router({
  getSendFeedback: t.procedure
    .input(z.object({ json: FeedbackSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendFeedback: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
