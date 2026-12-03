import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminTeamsSettingsSetIcon = os
  .route({
    method: 'POST',
    path: '/admin.teams.settings.setIcon',
    tags: ['admin.teams.settings', 'admin'],
    description: 'Sets the icon of a workspace.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
