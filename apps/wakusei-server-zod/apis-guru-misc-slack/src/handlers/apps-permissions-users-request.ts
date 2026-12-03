import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsUsersRequest = os
  .route({
    method: 'GET',
    path: '/apps.permissions.users.request',
    tags: ['apps.permissions.users', 'apps'],
    description:
      'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(
    z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string(), user: z.string() }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
