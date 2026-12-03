import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetRetainedMessageResponseSchema, ListRetainedMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const retainedMessageRouter = t.router({
  getRetainedMessageTopic: t.procedure
    .input(z.object({ topic: z.string() }))
    .output(GetRetainedMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetainedMessage: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(200).exactOptional(),
      }),
    )
    .output(ListRetainedMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
