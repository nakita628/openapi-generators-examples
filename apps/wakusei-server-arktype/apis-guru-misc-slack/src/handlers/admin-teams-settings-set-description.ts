import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminTeamsSettingsSetDescription = os
  .route({
    method: 'POST',
    path: '/admin.teams.settings.setDescription',
    tags: ['admin.teams.settings', 'admin'],
    description: 'Set the description of a given workspace.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
