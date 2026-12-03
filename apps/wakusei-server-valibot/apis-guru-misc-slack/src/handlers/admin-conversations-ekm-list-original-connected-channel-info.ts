import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsEkmListOriginalConnectedChannelInfo = os
  .route({
    method: 'GET',
    path: '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
    tags: ['admin.conversations.ekm', 'admin'],
    description:
      'List all disconnected channels—i.e., channels that were once connected to other workspaces and then disconnected—and the corresponding original channel IDs for key revocation with EKM.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.string(),
      channel_ids: v.optional(v.string()),
      team_ids: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
