import { os } from '@orpc/server'
import * as z from 'zod'
import { ObjsChannelSchema } from '../components'

export const getAdminConversationsSearch = os
  .route({
    method: 'GET',
    path: '/admin.conversations.search',
    tags: ['admin.conversations', 'admin'],
    description: 'Search for public or private channels in an Enterprise organization.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      team_ids: z.string().exactOptional(),
      query: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
