import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ObjsChannelSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsSearchRouter = t.router({
  getAdminConversationsSearch: t.procedure
    .input(
      z.object({
        team_ids: z.string().exactOptional(),
        query: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        search_channel_types: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        sort_dir: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({ channels: z.array(ObjsChannelSchema), next_cursor: z.string() })
        .meta({ description: 'Schema for successful response of admin.conversations.search' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
