import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsSetTeams = os
  .route({
    method: 'POST',
    path: '/admin.conversations.setTeams',
    tags: ['admin.conversations', 'admin'],
    description:
      'Set the workspaces in an Enterprise grid org that connect to a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
