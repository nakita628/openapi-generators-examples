import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ message_id: z.string() }))
    .output(WhatsappMessageStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesStatus: t.procedure
    .input(
      z.object({
        ruleset_id: z.string(),
        per_page: z.int().max(100).default(50).exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(WhatsappMessageStatusListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
