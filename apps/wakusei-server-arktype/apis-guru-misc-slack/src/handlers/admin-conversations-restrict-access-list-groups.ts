import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAdminConversationsRestrictAccessListGroups = os
  .route({
    method: 'GET',
    path: '/admin.conversations.restrictAccess.listGroups',
    tags: ['admin.conversations.restrictAccess', 'admin'],
    description: 'List all IDP Groups linked to a channel',
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string'), channel_id: type('string'), 'team_id?': type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
