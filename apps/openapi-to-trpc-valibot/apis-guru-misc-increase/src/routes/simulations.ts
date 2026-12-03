import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const simulationsRouter = t.router({
  postSimulationsAccountStatements: t.procedure
    .input(SimulateAnAccountStatementBeingCreatedParametersSchema)
    .output(AccountStatementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsAccountTransfersAccountTransferIdComplete: t.procedure
    .input(
      v.object({
        account_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Transfer you wish to complete.'),
        ),
      }),
    )
    .output(AccountTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsAchTransfersAchTransferIdReturn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsAchTransfersAchTransferIdSubmit: t.procedure
    .input(
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer you wish to submit.'),
        ),
      }),
    )
    .output(AchTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardAuthorizations: t.procedure
    .input(SimulateAnAuthorizationOnACardParametersSchema)
    .output(InboundCardAuthorizationSimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardDisputesCardDisputeIdAction: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardRefunds: t.procedure
    .input(SimulateARefundOnACardParametersSchema)
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardSettlements: t.procedure
    .input(SimulateSettlingACardAuthorizationParametersSchema)
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckDepositsCheckDepositIdReject: t.procedure
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to reject.'),
        ),
      }),
    )
    .output(CheckDepositSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckDepositsCheckDepositIdReturn: t.procedure
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to return.'),
        ),
      }),
    )
    .output(CheckDepositSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckDepositsCheckDepositIdSubmit: t.procedure
    .input(
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to submit.'),
        ),
      }),
    )
    .output(CheckDepositSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckTransfersCheckTransferIdDeposit: t.procedure
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer you wish to mark deposited.'),
        ),
      }),
    )
    .output(CheckTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckTransfersCheckTransferIdMail: t.procedure
    .input(
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer you wish to mail.'),
        ),
      }),
    )
    .output(CheckTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsDigitalWalletTokenRequests: t.procedure
    .input(SimulateDigitalWalletProvisioningForACardParametersSchema)
    .output(InboundDigitalWalletTokenRequestSimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsDocuments: t.procedure
    .input(SimulateATaxDocumentBeingCreatedParametersSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundAchTransfers: t.procedure
    .input(SimulateAnAchTransferToYourAccountParametersSchema)
    .output(InboundAchTransferSimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundRealTimePaymentsTransfers: t.procedure
    .input(SimulateARealTimePaymentsTransferToYourAccountParametersSchema)
    .output(InboundRealTimePaymentsTransferSimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundWireDrawdownRequests: t.procedure
    .input(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema)
    .output(InboundWireDrawdownRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundWireTransfers: t.procedure
    .input(SimulateAWireTransferToYourAccountParametersSchema)
    .output(InboundWireTransferSimulationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsWireTransfersWireTransferIdReverse: t.procedure
    .input(
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer you wish to reverse.'),
        ),
      }),
    )
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsWireTransfersWireTransferIdSubmit: t.procedure
    .input(
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer you wish to submit.'),
        ),
      }),
    )
    .output(WireTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
