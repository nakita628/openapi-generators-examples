import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      token: z.string().exactOptional(),
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from apps.uninstall method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
