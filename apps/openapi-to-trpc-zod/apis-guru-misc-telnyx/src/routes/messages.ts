import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
  OutboundMessagePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(CreateMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesLongCode: t.procedure
    .input(CreateLongCodeMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesNumberPool: t.procedure
    .input(CreateNumberPoolMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesShortCode: t.procedure
    .input(CreateShortCodeMessageRequestSchema)
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
