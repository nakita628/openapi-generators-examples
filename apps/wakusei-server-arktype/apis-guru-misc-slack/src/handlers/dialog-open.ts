import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getDialogOpen = os
  .route({
    method: 'GET',
    path: '/dialog.open',
    tags: ['dialog'],
    description: 'Open a dialog with a user',
    successDescription: 'Typical success response is quite minimal.',
  })
  .input(type({ dialog: type('string'), trigger_id: type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from dialog.open method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
