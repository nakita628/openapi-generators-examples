import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminAppsRestrict = os
  .route({
    method: 'POST',
    path: '/admin.apps.restrict',
    tags: ['admin.apps', 'admin'],
    description: 'Restrict an app for installation on a workspace.',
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
