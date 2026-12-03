import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getAppsUninstall = os
  .route({
    method: 'GET',
    path: '/apps.uninstall',
    tags: ['apps'],
    description: 'Uninstalls your app from a workspace.',
    successDescription: 'Typical success response',
  })
  .input(
    v.object({
      token: v.optional(v.string()),
      client_id: v.optional(v.string()),
      client_secret: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from apps.uninstall method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
