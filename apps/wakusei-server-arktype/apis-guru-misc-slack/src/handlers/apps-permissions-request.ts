import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsRequest = os
  .route({
    method: 'GET',
    path: '/apps.permissions.request',
    tags: ['apps.permissions', 'apps'],
    description: 'Allows an app to request additional scopes',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(type({ token: type('string'), scopes: type('string'), trigger_id: type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from apps.permissions.request method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
