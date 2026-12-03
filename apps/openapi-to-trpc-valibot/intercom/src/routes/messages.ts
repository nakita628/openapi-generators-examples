import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateMessageRequestSchema,
  MessageSchema,
  WhatsappMessageStatusListSchema,
  WhatsappMessageStatusSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(CreateMessageRequestSchema)
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesWhatsappStatus: t.procedure
    .input(v.object({ message_id: v.string() }))
    .output(WhatsappMessageStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesStatus: t.procedure
    .input(
      v.object({
        ruleset_id: v.string(),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 50),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(WhatsappMessageStatusListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
