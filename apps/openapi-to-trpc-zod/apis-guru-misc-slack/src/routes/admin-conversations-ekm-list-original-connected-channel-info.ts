import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsEkmListOriginalConnectedChannelInfoRouter = t.router({
  getAdminConversationsEkmListOriginalConnectedChannelInfo: t.procedure
    .input(
      z.object({
        token: z.string(),
        channel_ids: z.string().exactOptional(),
        team_ids: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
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
