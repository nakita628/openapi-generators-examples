import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsEkmListOriginalConnectedChannelInfoRouter = t.router({
  getAdminConversationsEkmListOriginalConnectedChannelInfo: t.procedure
    .input(
      v.object({
        token: v.string(),
        channel_ids: v.optional(v.string()),
        team_ids: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
