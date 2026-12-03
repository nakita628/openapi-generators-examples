import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesLongCode: t.procedure
    .input(CreateLongCodeMessageRequestSchema)
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesNumberPool: t.procedure
    .input(CreateNumberPoolMessageRequestSchema)
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesShortCode: t.procedure
    .input(CreateShortCodeMessageRequestSchema)
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
