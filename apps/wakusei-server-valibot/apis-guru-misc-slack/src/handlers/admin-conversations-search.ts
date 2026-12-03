import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      team_ids: v.optional(v.string()),
      query: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      search_channel_types: v.optional(v.string()),
      sort: v.optional(v.string()),
      sort_dir: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ channels: v.array(ObjsChannelSchema), next_cursor: v.string() }),
      v.description('Schema for successful response of admin.conversations.search'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
