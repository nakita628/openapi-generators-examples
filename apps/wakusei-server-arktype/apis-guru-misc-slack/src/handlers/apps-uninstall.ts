import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'token?': type('string'),
      'client_id?': type('string'),
      'client_secret?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from apps.uninstall method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
