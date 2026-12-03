import { os } from '@orpc/server'
import { LedgerUpdatedEventSchema } from '../components'

export const postLedgerUpdated = os
  .route({
    method: 'POST',
    path: '/ledger_updated',
    summary: 'Triggered when a batch of ledger operations is persisted for a subscription unit.',
    description:
      'Triggered when a batch of [ledger operations](/docs/api/ledger_operations) is persisted for a subscription unit.\nThe event content includes the related `ledger_operations`, `ledger_account_balance`, `grant_blocks`, and `ledger_entries`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(LedgerUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
