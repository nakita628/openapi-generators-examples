import { os } from '@orpc/server'
import { VirtualBankAccountDeletedEventSchema } from '../components'

export const postVirtualBankAccountDeleted = os
  .route({
    method: 'POST',
    path: '/virtual_bank_account_deleted',
    summary: 'Triggered when a virtual bank account is deleted.',
    description: 'Triggered when a virtual bank account is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(VirtualBankAccountDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
