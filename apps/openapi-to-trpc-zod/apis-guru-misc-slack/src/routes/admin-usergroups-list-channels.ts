import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminUsergroupsListChannelsRouter = t.router({
  getAdminUsergroupsListChannels: t.procedure
    .input(
      z.object({
        usergroup_id: z.string(),
        team_id: z.string().exactOptional(),
        include_num_members: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema })
        .meta({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
