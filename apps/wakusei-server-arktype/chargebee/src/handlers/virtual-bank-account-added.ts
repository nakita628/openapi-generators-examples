import { os } from '@orpc/server'
import { VirtualBankAccountAddedEventSchema } from '../components'

export const postVirtualBankAccountAdded = os
  .route({
    method: 'POST',
    path: '/virtual_bank_account_added',
    summary: 'Triggered when a virtual bank account is added.',
    description: 'Triggered when a virtual bank account is added.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(VirtualBankAccountAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
