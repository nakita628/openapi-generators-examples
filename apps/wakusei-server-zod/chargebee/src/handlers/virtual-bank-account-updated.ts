import { os } from '@orpc/server'
import { VirtualBankAccountUpdatedEventSchema } from '../components'

export const postVirtualBankAccountUpdated = os
  .route({
    method: 'POST',
    path: '/virtual_bank_account_updated',
    summary: 'Triggered when the virtual bank account is updated.',
    description: 'Triggered when the virtual bank account is updated.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(VirtualBankAccountUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
