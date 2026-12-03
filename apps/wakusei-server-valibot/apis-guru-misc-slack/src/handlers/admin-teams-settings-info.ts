import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAdminTeamsSettingsInfo = os
  .route({
    method: 'GET',
    path: '/admin.teams.settings.info',
    tags: ['admin.teams.settings', 'admin'],
    description: 'Fetch information about settings in a workspace',
    successDescription: 'Typical success response',
  })
  .input(v.object({ team_id: v.string() }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
