import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getDialogOpen = os
  .route({
    method: 'GET',
    path: '/dialog.open',
    tags: ['dialog'],
    description: 'Open a dialog with a user',
    successDescription: 'Typical success response is quite minimal.',
  })
  .input(v.object({ dialog: v.string(), trigger_id: v.string() }))
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from dialog.open method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
