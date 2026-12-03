import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const sendFeedbackRouter = t.router({
  getSendFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ json: FeedbackSchema })))
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendFeedback: t.procedure
    .output(Schema.toStandardSchemaV1(SeldonMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
