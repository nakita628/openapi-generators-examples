import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetConversationPrefsRouter = t.router({
  getAdminConversationsGetConversationPrefs: t.procedure
    .input(z.object({ channel_id: z.string() }))
    .output(
      z
        .strictObject({
          ok: DefsOkTrueSchema,
          prefs: z
            .object({
              can_thread: z
                .object({
                  type: z.array(z.string()).exactOptional(),
                  user: z.array(z.string()).exactOptional(),
                })
                .exactOptional(),
              who_can_post: z
                .object({
                  type: z.array(z.string()).exactOptional(),
                  user: z.array(z.string()).exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          description: 'Schema for successful response of admin.conversations.getConversationPrefs',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
