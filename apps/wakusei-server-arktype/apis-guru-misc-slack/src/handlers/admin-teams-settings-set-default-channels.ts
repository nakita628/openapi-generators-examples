import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminTeamsSettingsSetDefaultChannels = os
  .route({
    method: 'POST',
    path: '/admin.teams.settings.setDefaultChannels',
    tags: ['admin.teams.settings', 'admin'],
    description: 'Set the default channels of a workspace.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
