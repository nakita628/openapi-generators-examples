import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountStatementSchema,
  AccountTransferSchema,
  AchTransferSchema,
  CardDisputeSchema,
  CheckDepositSchema,
  CheckTransferSchema,
  DocumentSchema,
  InboundAchTransferSimulationResultSchema,
  InboundCardAuthorizationSimulationResultSchema,
  InboundDigitalWalletTokenRequestSimulationResultSchema,
  InboundRealTimePaymentsTransferSimulationResultSchema,
  InboundWireDrawdownRequestSchema,
  InboundWireTransferSimulationResultSchema,
  SimulateARealTimePaymentsTransferToYourAccountParametersSchema,
  SimulateARefundOnACardParametersSchema,
  SimulateATaxDocumentBeingCreatedParametersSchema,
  SimulateAWireTransferToYourAccountParametersSchema,
  SimulateAnAccountStatementBeingCreatedParametersSchema,
  SimulateAnAchTransferToYourAccountParametersSchema,
  SimulateAnAuthorizationOnACardParametersSchema,
  SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema,
  SimulateDigitalWalletProvisioningForACardParametersSchema,
  SimulateSettlingACardAuthorizationParametersSchema,
  TransactionSchema,
  WireTransferSchema,
} from '../components'

export const postSimulationsAccountStatements = os
  .route({
    method: 'POST',
    path: '/simulations/account_statements',
    summary: 'Simulate an Account Statement being created',
    description:
      'Simulates an [Account Statement](#account-statements) being created for an account. In production, Account Statements are generated once per month.',
    successDescription: 'Account Statement',
  })
  .input(SimulateAnAccountStatementBeingCreatedParametersSchema)
  .output(AccountStatementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsAccountTransfersAccountTransferIdComplete = os
  .route({
    method: 'POST',
    path: '/simulations/account_transfers/{account_transfer_id}/complete',
    summary: 'Complete a Sandbox Account Transfer',
    description:
      'If your account is configured to require approval for each transfer, this endpoint simulates the approval of an [Account Transfer](#account-transfers). You can also approve sandbox Account Transfers in the dashboard. This transfer must first have a `status` of `pending_approval`.',
    successDescription: 'Account Transfer',
  })
  .input(
    v.object({
      account_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Account Transfer you wish to complete.'),
      ),
    }),
  )
  .output(AccountTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsAchTransfersAchTransferIdReturn = os
  .route({
    method: 'POST',
    path: '/simulations/ach_transfers/{ach_transfer_id}/return',
    summary: 'Return a Sandbox ACH Transfer',
    description:
      'Simulates the return of an [ACH Transfer](#ach-transfers) by the Federal Reserve due to an error condition. This will also create a Transaction to account for the returned funds. This transfer must first have a `status` of `submitted`.',
    successDescription: 'ACH Transfer',
  })
  .input(
    v.object({
      ach_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the ACH Transfer you wish to return.'),
      ),
      reason: v.optional(
        v.pipe(
          v.picklist([
            'insufficient_fund',
            'no_account',
            'account_closed',
            'invalid_account_number_structure',
            'account_frozen_entry_returned_per_ofac_instruction',
            'credit_entry_refused_by_receiver',
            'unauthorized_debit_to_consumer_account_using_corporate_sec_code',
            'corporate_customer_advised_not_authorized',
            'payment_stopped',
            'non_transaction_account',
            'uncollected_funds',
            'routing_number_check_digit_error',
            'customer_advised_unauthorized_improper_ineligible_or_incomplete',
            'amount_field_error',
            'authorization_revoked_by_customer',
            'invalid_ach_routing_number',
            'file_record_edit_criteria',
            'enr_invalid_individual_name',
            'returned_per_odfi_request',
            'addenda_error',
            'limited_participation_dfi',
            'incorrectly_coded_outbound_international_payment',
            'other',
          ]),
          v.description(
            'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
          ),
        ),
      ),
    }),
  )
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsAchTransfersAchTransferIdSubmit = os
  .route({
    method: 'POST',
    path: '/simulations/ach_transfers/{ach_transfer_id}/submit',
    summary: 'Submit a Sandbox ACH Transfer',
    description:
      'Simulates the submission of an [ACH Transfer](#ach-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_submission`. In production, Increase submits ACH Transfers to the Federal Reserve three times per day on weekdays. Since sandbox ACH Transfers are not submitted to the Federal Reserve, this endpoint allows you to skip that delay and transition the ACH Transfer to a status of `submitted`.',
    successDescription: 'ACH Transfer',
  })
  .input(
    v.object({
      ach_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the ACH Transfer you wish to submit.'),
      ),
    }),
  )
  .output(AchTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCardAuthorizations = os
  .route({
    method: 'POST',
    path: '/simulations/card_authorizations',
    summary: 'Simulate an authorization on a Card',
    description:
      'Simulates a purchase authorization on a [Card](#cards). Depending on the balance available to the card and the `amount` submitted, the authorization activity will result in a [Pending Transaction](#pending-transactions) of type `card_authorization` or a [Declined Transaction](#declined-transactions) of type `card_decline`. You can pass either a Card id or a [Digital Wallet Token](#digital-wallet-tokens) id to simulate the two different ways purchases can be made.',
    successDescription: 'Inbound Card Authorization Simulation Result',
  })
  .input(SimulateAnAuthorizationOnACardParametersSchema)
  .output(InboundCardAuthorizationSimulationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCardDisputesCardDisputeIdAction = os
  .route({
    method: 'POST',
    path: '/simulations/card_disputes/{card_dispute_id}/action',
    summary: 'Simulates advancing the state of a card dispute',
    description:
      'After a [Card Dispute](#card-disputes) is created in production, the dispute will be reviewed. Since no review happens in sandbox, this endpoint simulates moving a Card Dispute into a rejected or accepted state. A Card Dispute can only be actioned one time and must have a status of `pending_reviewing`.',
    successDescription: 'Card Dispute',
  })
  .input(
    v.object({
      card_dispute_id: v.pipe(v.string(), v.description('The dispute you would like to action.')),
      explanation: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('Why the dispute was rejected. Not required for accepting disputes.'),
        ),
      ),
      status: v.pipe(
        v.picklist(['accepted', 'rejected']),
        v.description('The status to move the dispute to.'),
      ),
    }),
  )
  .output(CardDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCardRefunds = os
  .route({
    method: 'POST',
    path: '/simulations/card_refunds',
    summary: 'Simulate a refund on a card',
    description:
      'Simulates refunding a card transaction. The full value of the original sandbox transaction is refunded.',
    successDescription: 'Transaction',
  })
  .input(SimulateARefundOnACardParametersSchema)
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCardSettlements = os
  .route({
    method: 'POST',
    path: '/simulations/card_settlements',
    summary: 'Simulate settling a card authorization',
    description:
      'Simulates the settlement of an authorization by a card acquirer. After a card authorization is created, the merchant will eventually send a settlement. This simulates that event, which may occur many days after the purchase in production. The amount settled can be different from the amount originally authorized, for example, when adding a tip to a restaurant bill.',
    successDescription: 'Transaction',
  })
  .input(SimulateSettlingACardAuthorizationParametersSchema)
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCheckDepositsCheckDepositIdReject = os
  .route({
    method: 'POST',
    path: '/simulations/check_deposits/{check_deposit_id}/reject',
    summary: 'Reject a Sandbox Check Deposit',
    description:
      'Simulates the rejection of a [Check Deposit](#check-deposits) by Increase due to factors like poor image quality. This Check Deposit must first have a `status` of `pending`.',
    successDescription: 'Check Deposit',
  })
  .input(
    v.object({
      check_deposit_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Deposit you wish to reject.'),
      ),
    }),
  )
  .output(CheckDepositSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCheckDepositsCheckDepositIdReturn = os
  .route({
    method: 'POST',
    path: '/simulations/check_deposits/{check_deposit_id}/return',
    summary: 'Return a Sandbox Check Deposit',
    description:
      'Simulates the return of a [Check Deposit](#check-deposits). This Check Deposit must first have a `status` of `submitted`.',
    successDescription: 'Check Deposit',
  })
  .input(
    v.object({
      check_deposit_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Deposit you wish to return.'),
      ),
    }),
  )
  .output(CheckDepositSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCheckDepositsCheckDepositIdSubmit = os
  .route({
    method: 'POST',
    path: '/simulations/check_deposits/{check_deposit_id}/submit',
    summary: 'Submit a Sandbox Check Deposit',
    description:
      'Simulates the submission of a [Check Deposit](#check-deposits) to the Federal Reserve. This Check Deposit must first have a `status` of `pending`.',
    successDescription: 'Check Deposit',
  })
  .input(
    v.object({
      check_deposit_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Deposit you wish to submit.'),
      ),
    }),
  )
  .output(CheckDepositSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCheckTransfersCheckTransferIdDeposit = os
  .route({
    method: 'POST',
    path: '/simulations/check_transfers/{check_transfer_id}/deposit',
    summary: 'Deposit a Sandbox Check Transfer',
    description:
      'Simulates a [Check Transfer](#check-transfers) being deposited at a bank. This transfer must first have a `status` of `mailed`.',
    successDescription: 'Check Transfer',
  })
  .input(
    v.object({
      check_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Transfer you wish to mark deposited.'),
      ),
    }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsCheckTransfersCheckTransferIdMail = os
  .route({
    method: 'POST',
    path: '/simulations/check_transfers/{check_transfer_id}/mail',
    summary: 'Mail a Sandbox Check Transfer',
    description:
      'Simulates the mailing of a [Check Transfer](#check-transfers), which happens once per weekday in production but can be sped up in sandbox. This transfer must first have a `status` of `pending_approval` or `pending_submission`.',
    successDescription: 'Check Transfer',
  })
  .input(
    v.object({
      check_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Transfer you wish to mail.'),
      ),
    }),
  )
  .output(CheckTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsDigitalWalletTokenRequests = os
  .route({
    method: 'POST',
    path: '/simulations/digital_wallet_token_requests',
    summary: 'Simulate digital wallet provisioning for a card',
    description:
      'Simulates a user attempting add a [Card](#cards) to a digital wallet such as Apple Pay.',
    successDescription: 'Inbound Digital Wallet Token Request Simulation Result',
  })
  .input(SimulateDigitalWalletProvisioningForACardParametersSchema)
  .output(InboundDigitalWalletTokenRequestSimulationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsDocuments = os
  .route({
    method: 'POST',
    path: '/simulations/documents',
    summary: 'Simulate a tax document being created',
    description: 'Simulates an tax document being created for an account.',
    successDescription: 'Document',
  })
  .input(SimulateATaxDocumentBeingCreatedParametersSchema)
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsInboundAchTransfers = os
  .route({
    method: 'POST',
    path: '/simulations/inbound_ach_transfers',
    summary: 'Simulate an ACH Transfer to your account',
    description:
      'Simulates an inbound ACH transfer to your account. This imitates initiating a transaction to an Increase account from a different financial institution. The transfer may be either a credit or a debit depending on if the `amount` is positive or negative. The result of calling this API will be either a [Transaction](#transactions) or a [Declined Transaction](#declined-transactions) depending on whether or not the transfer is allowed.',
    successDescription: 'Inbound ACH Transfer Simulation Result',
  })
  .input(SimulateAnAchTransferToYourAccountParametersSchema)
  .output(InboundAchTransferSimulationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsInboundRealTimePaymentsTransfers = os
  .route({
    method: 'POST',
    path: '/simulations/inbound_real_time_payments_transfers',
    summary: 'Simulate a Real Time Payments Transfer to your account',
    description:
      'Simulates an inbound Real Time Payments transfer to your account. Real Time Payments are a beta feature.',
    successDescription: 'Inbound Real Time Payments Transfer Simulation Result',
  })
  .input(SimulateARealTimePaymentsTransferToYourAccountParametersSchema)
  .output(InboundRealTimePaymentsTransferSimulationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsInboundWireDrawdownRequests = os
  .route({
    method: 'POST',
    path: '/simulations/inbound_wire_drawdown_requests',
    summary: 'Simulate an Inbound Wire Drawdown request being created',
    description:
      'Simulates the receival of an [Inbound Wire Drawdown Request](#inbound-wire-drawdown-requests).',
    successDescription: 'Inbound Wire Drawdown Request',
  })
  .input(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema)
  .output(InboundWireDrawdownRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsInboundWireTransfers = os
  .route({
    method: 'POST',
    path: '/simulations/inbound_wire_transfers',
    summary: 'Simulate a Wire Transfer to your account',
    description: 'Simulates an inbound Wire Transfer to your account.',
    successDescription: 'Inbound Wire Transfer Simulation Result',
  })
  .input(SimulateAWireTransferToYourAccountParametersSchema)
  .output(InboundWireTransferSimulationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsWireTransfersWireTransferIdReverse = os
  .route({
    method: 'POST',
    path: '/simulations/wire_transfers/{wire_transfer_id}/reverse',
    summary: 'Reverse a Sandbox Wire Transfer',
    description:
      "Simulates the reversal of a [Wire Transfer](#wire-transfers) by the Federal Reserve due to error conditions. This will also create a [Transaction](#transaction) to account for the returned funds. This Wire Transfer must first have a `status` of `complete`.'",
    successDescription: 'Wire Transfer',
  })
  .input(
    v.object({
      wire_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Wire Transfer you wish to reverse.'),
      ),
    }),
  )
  .output(WireTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimulationsWireTransfersWireTransferIdSubmit = os
  .route({
    method: 'POST',
    path: '/simulations/wire_transfers/{wire_transfer_id}/submit',
    summary: 'Submit a Sandbox Wire Transfer',
    description:
      'Simulates the submission of a [Wire Transfer](#wire-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_creating`.',
    successDescription: 'Wire Transfer',
  })
  .input(
    v.object({
      wire_transfer_id: v.pipe(
        v.string(),
        v.description('The identifier of the Wire Transfer you wish to submit.'),
      ),
    }),
  )
  .output(WireTransferSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
