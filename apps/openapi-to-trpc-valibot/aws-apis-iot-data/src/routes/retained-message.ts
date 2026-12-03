import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetRetainedMessageResponseSchema, ListRetainedMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const retainedMessageRouter = t.router({
  getRetainedMessageTopic: t.procedure
    .input(v.object({ topic: v.string() }))
    .output(GetRetainedMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetainedMessage: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
        }),
      ),
    )
    .output(ListRetainedMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
