import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsRequest = os
  .route({
    method: 'GET',
    path: '/apps.permissions.request',
    tags: ['apps.permissions', 'apps'],
    description: 'Allows an app to request additional scopes',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string() }))
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from apps.permissions.request method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
