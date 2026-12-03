import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string(), user: v.string() }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
