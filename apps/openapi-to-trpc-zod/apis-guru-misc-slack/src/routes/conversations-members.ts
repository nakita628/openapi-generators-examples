import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const conversationsMembersRouter = t.router({
  getConversationsMembers: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          members: z
            .array(DefsUserIdSchema)
            .min(1)
            .refine((val) => new Set(val).size === val.length),
          ok: DefsOkTrueSchema,
          response_metadata: z.strictObject({ next_cursor: z.string() }),
        })
        .meta({ description: 'Schema for successful response conversations.members method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
