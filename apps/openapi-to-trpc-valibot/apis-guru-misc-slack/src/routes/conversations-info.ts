import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsInfoRouter = t.router({
  getConversationsInfo: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          channel: v.string(),
          include_locale: v.boolean(),
          include_num_members: v.boolean(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response conversations.info'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
