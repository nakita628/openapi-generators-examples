import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
