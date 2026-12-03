import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsRepliesRouter = t.router({
  getConversationsReplies: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        ts: z.number().exactOptional(),
        latest: z.number().exactOptional(),
        oldest: z.number().exactOptional(),
        inclusive: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          has_more: z.boolean().exactOptional(),
          messages: z.array(z.any()),
          ok: DefsOkTrueSchema,
        })
        .meta({ description: 'Schema for successful response from conversations.replies method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
