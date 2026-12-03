import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAppsPermissionsRequest = os
  .route({
    method: 'GET',
    path: '/apps.permissions.request',
    tags: ['apps.permissions', 'apps'],
    description: 'Allows an app to request additional scopes',
    successDescription: 'Standard success response when used with a user token',
  })
  .input(z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string() }))
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from apps.permissions.request method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
