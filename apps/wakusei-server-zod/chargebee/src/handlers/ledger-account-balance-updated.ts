import { os } from '@orpc/server'
import { LedgerAccountBalanceUpdatedEventSchema } from '../components'

export const postLedgerAccountBalanceUpdated = os
  .route({
    method: 'POST',
    path: '/ledger_account_balance_updated',
    summary: 'Triggered when a ledger account balance changes for a subscription unit.',
    description:
      'Triggered when a [ledger account balance](/docs/api/ledger_account_balances) changes for a subscription unit.\nThe event content includes the updated `ledger_account_balance`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(LedgerAccountBalanceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
