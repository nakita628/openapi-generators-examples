import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ObjsChannelSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsSearchRouter = t.router({
  getAdminConversationsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          team_ids: v.string(),
          query: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
          search_channel_types: v.string(),
          sort: v.string(),
          sort_dir: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({ channels: v.array(ObjsChannelSchema), next_cursor: v.string() }),
        v.description('Schema for successful response of admin.conversations.search'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
