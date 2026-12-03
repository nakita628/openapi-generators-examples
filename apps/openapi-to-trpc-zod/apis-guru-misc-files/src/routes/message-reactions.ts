import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MessageReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const messageReactionsRouter = t.router({
  getMessageReactions: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        message_id: z.int32(),
      }),
    )
    .output(z.array(MessageReactionEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageReactions: t.procedure.output(MessageReactionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMessageReactionsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(MessageReactionEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessageReactionsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
