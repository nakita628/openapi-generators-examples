import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsGetConversationPrefsRouter = t.router({
  getAdminConversationsGetConversationPrefs: t.procedure
    .input(v.object({ channel_id: v.string() }))
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          prefs: v.optional(
            v.partial(
              v.object({
                can_thread: v.partial(
                  v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
                ),
                who_can_post: v.partial(
                  v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
                ),
              }),
            ),
          ),
        }),
        v.description('Schema for successful response of admin.conversations.getConversationPrefs'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
