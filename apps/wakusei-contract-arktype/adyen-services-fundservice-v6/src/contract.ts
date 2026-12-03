import { oc } from '@orpc/contract'
import {
  AccountHolderBalanceRequestSchema,
  AccountHolderBalanceResponseSchema,
  AccountHolderTransactionListRequestSchema,
  AccountHolderTransactionListResponseSchema,
  DebitAccountHolderRequestSchema,
  DebitAccountHolderResponseSchema,
  PayoutAccountHolderRequestSchema,
  PayoutAccountHolderResponseSchema,
  RefundFundsTransferRequestSchema,
  RefundFundsTransferResponseSchema,
  RefundNotPaidOutTransfersRequestSchema,
  RefundNotPaidOutTransfersResponseSchema,
  SetupBeneficiaryRequestSchema,
  SetupBeneficiaryResponseSchema,
  TransferFundsRequestSchema,
  TransferFundsResponseSchema,
} from './components'

export const contract = {
  postAccountHolderBalance: oc
    .route({
      method: 'POST',
      path: '/accountHolderBalance',
      tags: ['General'],
      summary: 'Get the balances of an account holder',
      description:
        "Returns the account balances of an account holder. An account's balances are organized according by currencies. This mean that an account may have multiple balances: one for each currency.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AccountHolderBalanceRequestSchema)
    .output(AccountHolderBalanceResponseSchema),
  postAccountHolderTransactionList: oc
    .route({
      method: 'POST',
      path: '/accountHolderTransactionList',
      tags: ['General'],
      summary: 'Get a list of transactions',
      description:
        "Returns a list of transactions for an account holder's accounts. You can specify the accounts and transaction statuses to be included on the list. The call returns a maximum of 50 transactions for each account. To retrieve all transactions, you must make another call with the 'page' value incremented. Transactions are listed in chronological order, with the most recent transaction first.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(AccountHolderTransactionListRequestSchema)
    .output(AccountHolderTransactionListResponseSchema),
  postDebitAccountHolder: oc
    .route({
      method: 'POST',
      path: '/debitAccountHolder',
      tags: ['General'],
      summary: 'Send a direct debit request',
      description:
        "Sends a direct debit request to an account holder's bank account. If the direct debit is successful, the funds are settled in the accounts specified in the split instructions. Adyen sends the result of the direct debit in a [`DIRECT_DEBIT_INITIATED`](https://docs.adyen.com/api-explorer/#/NotificationService/latest/post/DIRECT_DEBIT_INITIATED) notification webhook.\n\n To learn more about direct debits, see [Top up accounts](https://docs.adyen.com/classic-platforms/top-up-accounts).",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DebitAccountHolderRequestSchema)
    .output(DebitAccountHolderResponseSchema),
  postPayoutAccountHolder: oc
    .route({
      method: 'POST',
      path: '/payoutAccountHolder',
      tags: ['General'],
      summary: 'Pay out from an account to the account holder',
      description:
        'Pays out a specified amount from an account to the bank account of account holder.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(PayoutAccountHolderRequestSchema)
    .output(PayoutAccountHolderResponseSchema),
  postRefundFundsTransfer: oc
    .route({
      method: 'POST',
      path: '/refundFundsTransfer',
      tags: ['General'],
      summary: 'Refund a funds transfer',
      description:
        'Refunds funds transferred from one account to another. Both accounts must be in the same platform, but can have different account holders. ',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(RefundFundsTransferRequestSchema)
    .output(RefundFundsTransferResponseSchema),
  postRefundNotPaidOutTransfers: oc
    .route({
      method: 'POST',
      path: '/refundNotPaidOutTransfers',
      tags: ['General'],
      summary: 'Refund all transactions of an account since the most recent payout',
      description:
        "Refunds all the transactions of an account that have taken place since the most recent payout. This request is on a account basis (as opposed to a payment basis), so only the portion of the payment that was made to the specified account is refunded. The commissions, fees, and payments to other accounts remain in the accounts to which they were sent as designated by the original payment's split details.",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(RefundNotPaidOutTransfersRequestSchema)
    .output(RefundNotPaidOutTransfersResponseSchema),
  postSetupBeneficiary: oc
    .route({
      method: 'POST',
      path: '/setupBeneficiary',
      tags: ['General'],
      summary: "Designate a beneficiary account and transfer the benefactor's current balance",
      description:
        'Defines a benefactor and a beneficiary relationship between two accounts. At the time of benefactor/beneficiary setup, the funds in the benefactor account are transferred to the beneficiary account, and any further payments to the benefactor account are automatically sent to the beneficiary account. A series of benefactor/beneficiaries may not exceed four beneficiaries and may not have a cycle in it.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(SetupBeneficiaryRequestSchema)
    .output(SetupBeneficiaryResponseSchema),
  postTransferFunds: oc
    .route({
      method: 'POST',
      path: '/transferFunds',
      tags: ['General'],
      summary: 'Transfer funds between platform accounts',
      description:
        'Transfers funds from one account to another account. Both accounts must be in the same platform, but can have different account holders. The transfer must include a transfer code, which should be determined by the platform, in compliance with local regulations.',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(TransferFundsRequestSchema)
    .output(TransferFundsResponseSchema),
}
