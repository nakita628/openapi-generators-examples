import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SimulateAnAccountStatementBeingCreatedParametersSchema))
    .output(Schema.toStandardSchemaV1(AccountStatementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsAccountTransfersAccountTransferIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Account Transfer you wish to complete.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsAchTransfersAchTransferIdReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ach_transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer you wish to return.',
          }),
          reason: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The reason why the Federal Reserve or destination bank returned this transfer. Defaults to `no_account`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AchTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsAchTransfersAchTransferIdSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ach_transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer you wish to submit.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AchTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardAuthorizations: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateAnAuthorizationOnACardParametersSchema))
    .output(Schema.toStandardSchemaV1(InboundCardAuthorizationSimulationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardDisputesCardDisputeIdAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_dispute_id: Schema.String.annotate({
            description: 'The dispute you would like to action.',
          }),
          explanation: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description: 'Why the dispute was rejected. Not required for accepting disputes.',
            }),
          ),
          status: Schema.Literals(['accepted', 'rejected']).annotate({
            description: 'The status to move the dispute to.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CardDisputeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardRefunds: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateARefundOnACardParametersSchema))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCardSettlements: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateSettlingACardAuthorizationParametersSchema))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckDepositsCheckDepositIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit you wish to reject.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckDepositSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckDepositsCheckDepositIdReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit you wish to return.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckDepositSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckDepositsCheckDepositIdSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit you wish to submit.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckDepositSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckTransfersCheckTransferIdDeposit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Check Transfer you wish to mark deposited.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsCheckTransfersCheckTransferIdMail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Check Transfer you wish to mail.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CheckTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsDigitalWalletTokenRequests: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateDigitalWalletProvisioningForACardParametersSchema))
    .output(Schema.toStandardSchemaV1(InboundDigitalWalletTokenRequestSimulationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateATaxDocumentBeingCreatedParametersSchema))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundAchTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateAnAchTransferToYourAccountParametersSchema))
    .output(Schema.toStandardSchemaV1(InboundAchTransferSimulationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundRealTimePaymentsTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(SimulateARealTimePaymentsTransferToYourAccountParametersSchema),
    )
    .output(Schema.toStandardSchemaV1(InboundRealTimePaymentsTransferSimulationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundWireDrawdownRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema),
    )
    .output(Schema.toStandardSchemaV1(InboundWireDrawdownRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsInboundWireTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(SimulateAWireTransferToYourAccountParametersSchema))
    .output(Schema.toStandardSchemaV1(InboundWireTransferSimulationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsWireTransfersWireTransferIdReverse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wire_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Wire Transfer you wish to reverse.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WireTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimulationsWireTransfersWireTransferIdSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wire_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Wire Transfer you wish to submit.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WireTransferSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
