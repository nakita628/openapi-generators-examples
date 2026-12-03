import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getDialogOpen = os
  .route({
    method: 'GET',
    path: '/dialog.open',
    tags: ['dialog'],
    description: 'Open a dialog with a user',
    successDescription: 'Typical success response is quite minimal.',
  })
  .input(z.object({ dialog: z.string(), trigger_id: z.string() }))
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from dialog.open method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
