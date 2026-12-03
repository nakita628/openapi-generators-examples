import { initTRPC } from '@trpc/server'
import { accountHolderBalanceRouter } from './account-holder-balance'
import { accountHolderTransactionListRouter } from './account-holder-transaction-list'
import { debitAccountHolderRouter } from './debit-account-holder'
import { payoutAccountHolderRouter } from './payout-account-holder'
import { refundFundsTransferRouter } from './refund-funds-transfer'
import { refundNotPaidOutTransfersRouter } from './refund-not-paid-out-transfers'
import { setupBeneficiaryRouter } from './setup-beneficiary'
import { transferFundsRouter } from './transfer-funds'

const t = initTRPC.create()

export const appRouter = t.router({
  accountHolderBalance: accountHolderBalanceRouter,
  accountHolderTransactionList: accountHolderTransactionListRouter,
  debitAccountHolder: debitAccountHolderRouter,
  payoutAccountHolder: payoutAccountHolderRouter,
  refundFundsTransfer: refundFundsTransferRouter,
  refundNotPaidOutTransfers: refundNotPaidOutTransfersRouter,
  setupBeneficiary: setupBeneficiaryRouter,
  transferFunds: transferFundsRouter,
})
