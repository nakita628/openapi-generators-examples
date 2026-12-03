import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminUsergroupsListChannelsRouter = t.router({
  getAdminUsergroupsListChannels: t.procedure
    .input(
      v.object({
        usergroup_id: v.string(),
        team_id: v.optional(v.string()),
        include_num_members: v.optional(v.boolean()),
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
