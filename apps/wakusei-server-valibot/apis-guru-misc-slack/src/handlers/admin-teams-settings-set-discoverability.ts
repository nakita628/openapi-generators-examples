import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminTeamsSettingsSetDiscoverability = os
  .route({
    method: 'POST',
    path: '/admin.teams.settings.setDiscoverability',
    tags: ['admin.teams.settings', 'admin'],
    description: 'An API method that allows admins to set the discoverability of a given workspace',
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
