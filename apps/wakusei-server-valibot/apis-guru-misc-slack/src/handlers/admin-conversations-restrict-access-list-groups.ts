import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsRestrictAccessListGroups = os
  .route({
    method: 'GET',
    path: '/admin.conversations.restrictAccess.listGroups',
    tags: ['admin.conversations.restrictAccess', 'admin'],
    description: 'List all IDP Groups linked to a channel',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string(), channel_id: v.string(), team_id: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
