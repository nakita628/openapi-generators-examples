import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const usersConversationsRouter = t.router({
  getUsersConversations: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        user: z.string().exactOptional(),
        types: z.string().exactOptional(),
        exclude_archived: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({
          channels: z
            .array(ObjsConversationSchema)
            .refine((val) => new Set(val).size === val.length),
          ok: DefsOkTrueSchema,
          response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
        })
        .meta({
          description:
            'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
