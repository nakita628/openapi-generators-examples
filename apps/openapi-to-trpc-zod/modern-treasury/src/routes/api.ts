import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountCapabilitySchema,
  AccountCollectionFlowCreateRequestSchema,
  AccountCollectionFlowSchema,
  AccountDetailSchema,
  AccountingSchema,
  AccountsTypeSchema,
  AddressRequestSchema,
  AsyncResponseSchema,
  BalanceCreateRequestSchema,
  BalanceReportSchema,
  BulkRequestCreateRequestSchema,
  BulkRequestSchema,
  BulkResultSchema,
  CaseSchema,
  ConnectionLegalEntityCreateRequestSchema,
  ConnectionLegalEntitySchema,
  ConnectionSchema,
  ContactDetailCreateRequestSchema,
  ContactDetailSchema,
  CounterpartyCollectAccountResponseSchema,
  CounterpartyCreateRequestSchema,
  CounterpartySchema,
  CurrencySchema,
  DocumentSchema,
  EmbeddableFlowCreateRequestSchema,
  EmbeddableFlowSchema,
  EventSchema,
  ExpectedPaymentCreateRequestSchema,
  ExpectedPaymentSchema,
  ExpectedPaymentTypeSchema,
  ExternalAccountCreateRequestSchema,
  ExternalAccountSchema,
  ExternalAccountTypeSchema,
  ExternalAccountVerificationAttemptSchema,
  ForeignExchangeQuoteCreateRequestSchema,
  ForeignExchangeQuoteSchema,
  HoldSchema,
  IdentificationCreateRequestSchema,
  IdentificationSchema,
  IncomingPaymentDetailCreateRequestSchema,
  IncomingPaymentDetailSchema,
  InternalAccountCreateRequestSchema,
  InternalAccountSchema,
  InvoiceCreateRequestSchema,
  InvoiceLineItemCreateRequestSchema,
  InvoiceLineItemSchema,
  InvoiceSchema,
  LedgerAccountBalanceMonitorCreateRequestSchema,
  LedgerAccountBalanceMonitorSchema,
  LedgerAccountCategoryCreateRequestSchema,
  LedgerAccountCategorySchema,
  LedgerAccountCreateRequestSchema,
  LedgerAccountSchema,
  LedgerAccountSettlementCreateRequestSchema,
  LedgerAccountSettlementSchema,
  LedgerAccountStatementCreateRequestSchema,
  LedgerAccountStatementSchema,
  LedgerCreateRequestSchema,
  LedgerEntryCreateRequestSchema,
  LedgerEntryPartialPostCreateRequestSchema,
  LedgerEntrySchema,
  LedgerSchema,
  LedgerTransactionCreateRequestSchema,
  LedgerTransactionSchema,
  LedgerTransactionVersionSchema,
  LegalEntityAddressCreateRequestSchema,
  LegalEntityAssociationCreateRequestSchema,
  LegalEntityAssociationSchema,
  LegalEntityBankSettingSchema,
  LegalEntityCreateRequestSchema,
  LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema,
  LegalEntitySchema,
  LegalEntityWealthEmploymentDetailSchema,
  LineItemRequestSchema,
  LineItemSchema,
  PaymentActionCreateRequestSchema,
  PaymentActionSchema,
  PaymentFlowCreateRequestSchema,
  PaymentFlowSchema,
  PaymentOrderAsyncCreateRequestSchema,
  PaymentOrderCreateRequestSchema,
  PaymentOrderSchema,
  PaymentOrderSubtypeSchema,
  PaymentOrderTypeSchema,
  PaymentReferenceObjectSchema,
  PingResponseSchema,
  ReconciliationRuleVariableSchema,
  ReturnCreateRequestSchema,
  ReturnSchema,
  ReversalSchema,
  RoutingDetailSchema,
  RoutingNumberLookupRequestSchema,
  StandaloneIdentificationCreateRequestSchema,
  ThirdPartyVerificationSchema,
  TransactionCreateRequestSchema,
  TransactionLineItemCreateRequestSchema,
  TransactionLineItemSchema,
  TransactionSchema,
  VirtualAccountCreateRequestSchema,
  VirtualAccountSchema,
  VirtualAccountSettingCreateRequestSchema,
  VirtualAccountSettingSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAccountCollectionFlows: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        client_token: z.string().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountCollectionFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountCollectionFlows: t.procedure
    .input(AccountCollectionFlowCreateRequestSchema)
    .output(AccountCollectionFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountCollectionFlowsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(AccountCollectionFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAccountCollectionFlowsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        status: z
          .literal('cancelled')
          .meta({
            description:
              'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
          }),
      }),
    )
    .output(AccountCollectionFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequests: t.procedure
    .input(
      z.object({
        action_type: z.enum(['create', 'update', 'delete']).exactOptional(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        resource_type: z
          .enum([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
          ])
          .exactOptional(),
        status: z.enum(['pending', 'processing', 'completed']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(BulkRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkRequests: t.procedure
    .input(BulkRequestCreateRequestSchema)
    .output(BulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequestsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BulkRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResults: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity_id: z.uuid().exactOptional(),
        entity_type: z
          .enum([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
            'bulk_error',
          ])
          .exactOptional(),
        per_page: z.int().exactOptional(),
        request_id: z.uuid().exactOptional(),
        request_type: z.literal('bulk_request').exactOptional(),
        status: z.enum(['pending', 'successful', 'failed']).exactOptional(),
      }),
    )
    .output(z.array(BulkResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResultsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BulkResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCases: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z.enum(['open', 'resolved']).exactOptional(),
        subject_id: z.uuid().exactOptional(),
        subject_type: z.literal('legal_entity').exactOptional(),
      }),
    )
    .output(z.array(CaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCasesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntities: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        connection_id: z.uuid().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z
          .enum(['completed', 'denied', 'failed', 'processing', 'suspended'])
          .exactOptional(),
      }),
    )
    .output(z.array(ConnectionLegalEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnectionLegalEntities: t.procedure
    .input(ConnectionLegalEntityCreateRequestSchema)
    .output(ConnectionLegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntitiesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ConnectionLegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConnectionLegalEntitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z
          .literal('processing')
          .meta({ description: 'The status of the connection legal entity.' })
          .exactOptional(),
      }),
    )
    .output(ConnectionLegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnections: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        vendor_customer_id: z.uuid().exactOptional(),
      }),
    )
    .output(z.array(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterparties: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.email().exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(CounterpartySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterparties: t.procedure
    .input(CounterpartyCreateRequestSchema)
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterpartiesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CounterpartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCounterpartiesId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCounterpartiesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        email: z.email().meta({ description: 'A new email for the counterparty.' }).exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        legal_entity_id: z
          .uuid()
          .nullable()
          .meta({ description: 'The id of the legal entity.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'A new name for the counterparty. Will only update if passed.' })
          .exactOptional(),
        send_remittance_advice: z
          .boolean()
          .meta({
            description:
              'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
          })
          .exactOptional(),
        taxpayer_identifier: z
          .string()
          .meta({ description: 'Either a valid SSN or EIN.' })
          .exactOptional(),
      }),
    )
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterpartiesIdCollectAccount: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        custom_redirect: z
          .url()
          .meta({
            description:
              'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
          })
          .exactOptional(),
        direction: z
          .enum(['credit', 'debit'])
          .meta({
            description:
              'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
          }),
        fields: z
          .array(
            z.enum([
              'name',
              'nameOnAccount',
              'taxpayerIdentifier',
              'accountType',
              'accountNumber',
              'ibanNumber',
              'clabeNumber',
              'walletAddress',
              'routingNumber',
              'abaWireRoutingNumber',
              'swiftCode',
              'auBsb',
              'caCpa',
              'cnaps',
              'gbSortCode',
              'inIfsc',
              'myBranchCode',
              'brCodigo',
              'routingNumberType',
              'address',
              'jpZenginCode',
              'seBankgiroClearingCode',
              'nzNationalClearingCode',
              'hkInterbankClearingCode',
              'dkInterbankClearingCode',
              'zaNationalClearingCode',
            ]),
          )
          .meta({
            description:
              'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
          })
          .exactOptional(),
        send_email: z
          .boolean()
          .meta({
            description:
              'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
          })
          .exactOptional(),
      }),
    )
    .output(CounterpartyCollectAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        documentable_id: z.uuid().exactOptional(),
        documentable_type: z
          .enum([
            'connection',
            'counterparty',
            'expected_payment',
            'identification',
            'incoming_payment_detail',
            'internal_account',
            'legal_entity',
            'payment_order',
            'return',
            'transaction',
          ])
          .exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure.output(DocumentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDocumentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsIdDownload: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiEmbeddableFlows: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z.string().exactOptional(),
        template: z
          .enum(['legal_entity_onboarding', 'account_collection', 'payment'])
          .exactOptional(),
      }),
    )
    .output(z.array(EmbeddableFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmbeddableFlows: t.procedure
    .input(EmbeddableFlowCreateRequestSchema)
    .output(EmbeddableFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddableFlowsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EmbeddableFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmbeddableFlowsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        status: z
          .literal('cancelled')
          .meta({
            description:
              'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
          }),
      }),
    )
    .output(EmbeddableFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity_id: z.uuid().exactOptional(),
        event_name: z.string().exactOptional(),
        event_time_end: z.iso.datetime({ offset: true }).exactOptional(),
        event_time_start: z.iso.datetime({ offset: true }).exactOptional(),
        per_page: z.int().exactOptional(),
        resource: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPayments: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        external_id: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z
          .enum(['archived', 'partially_reconciled', 'reconciled', 'unreconciled'])
          .exactOptional(),
        type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .exactOptional(),
        updated_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        updated_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(ExpectedPaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExpectedPayments: t.procedure
    .input(ExpectedPaymentCreateRequestSchema)
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPaymentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ExpectedPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExpectedPaymentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiExpectedPaymentsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        amount_lower_bound: z
          .int()
          .nullable()
          .meta({
            description:
              "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
          })
          .exactOptional(),
        amount_reconciled: z
          .int()
          .nullable()
          .meta({
            description:
              "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
          })
          .exactOptional(),
        amount_reconciled_direction: z
          .enum(['credit', 'debit'])
          .nullable()
          .meta({
            description:
              'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
          })
          .exactOptional(),
        amount_unreconciled: z
          .int()
          .nullable()
          .meta({
            description:
              "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
          })
          .exactOptional(),
        amount_unreconciled_direction: z
          .enum(['credit', 'debit'])
          .nullable()
          .meta({
            description:
              'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
          })
          .exactOptional(),
        amount_upper_bound: z
          .int()
          .nullable()
          .meta({
            description:
              "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
          })
          .exactOptional(),
        counterparty_id: z
          .uuid()
          .nullable()
          .meta({ description: 'The ID of the counterparty you expect for this payment.' })
          .exactOptional(),
        currency: CurrencySchema.meta({
          description:
            'Must conform to ISO 4217. Defaults to the currency of the internal account.',
        })
          .nullable()
          .exactOptional(),
        date_lower_bound: z.iso
          .date()
          .nullable()
          .meta({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' })
          .exactOptional(),
        date_upper_bound: z.iso
          .date()
          .nullable()
          .meta({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'An optional description for internal use.' })
          .exactOptional(),
        direction: z
          .enum(['credit', 'debit'])
          .nullable()
          .meta({
            description:
              'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        internal_account_id: z
          .uuid()
          .nullable()
          .meta({ description: 'The ID of the Internal Account for the expected payment.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        reconciliation_filters: z
          .object({})
          .nullable()
          .meta({ description: 'The reconciliation filters you have for this payment.' })
          .exactOptional(),
        reconciliation_groups: z
          .object({})
          .nullable()
          .meta({ description: 'The reconciliation groups you have for this payment.' })
          .exactOptional(),
        reconciliation_rule_variables: z
          .array(ReconciliationRuleVariableSchema)
          .meta({ description: 'An array of reconciliation rule variables for this payment.' })
          .exactOptional(),
        remittance_information: z
          .string()
          .nullable()
          .meta({
            description:
              'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
          })
          .exactOptional(),
        statement_descriptor: z
          .string()
          .nullable()
          .meta({
            description:
              'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
          })
          .exactOptional(),
        status: z
          .literal('reconciled')
          .nullable()
          .meta({
            description:
              "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
          })
          .exactOptional(),
        type: ExpectedPaymentTypeSchema.exactOptional(),
      }),
    )
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccounts: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_id: z.string().exactOptional(),
        party_name: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(ExternalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccounts: t.procedure
    .input(ExternalAccountCreateRequestSchema)
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccountsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalAccountsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiExternalAccountsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        account_type: ExternalAccountTypeSchema.exactOptional(),
        counterparty_id: z.uuid().nullable().exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
          })
          .exactOptional(),
        party_address: AddressRequestSchema.nullable().exactOptional(),
        party_name: z
          .string()
          .meta({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          })
          .exactOptional(),
        party_type: z
          .enum(['business', 'individual'])
          .nullable()
          .meta({ description: 'Either `individual` or `business`.' })
          .exactOptional(),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdCompleteVerification: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        amounts: z
          .array(z.int())
          .max(2)
          .meta({ examples: [[2, 4]] })
          .exactOptional(),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdVerify: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        currency: CurrencySchema.meta({
          description: 'Defaults to the currency of the originating account.',
        }).exactOptional(),
        fallback_type: z
          .literal('ach')
          .meta({
            description:
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
          })
          .exactOptional(),
        originating_account_id: z
          .uuid()
          .meta({
            description:
              'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
          }),
        payment_type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .meta({ description: 'Can be `ach`, `eft`, or `rtp`.' }),
        priority: z
          .enum(['high', 'normal'])
          .meta({
            description:
              'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.xor([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotes: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        base_currency: z.string().exactOptional(),
        effective_at_end: z.iso.date().exactOptional(),
        effective_at_start: z.iso.date().exactOptional(),
        expires_at: z.iso.datetime({ offset: true }).exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        target_currency: z.string().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(ForeignExchangeQuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiForeignExchangeQuotes: t.procedure
    .input(ForeignExchangeQuoteCreateRequestSchema)
    .output(ForeignExchangeQuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ForeignExchangeQuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHolds: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z.enum(['active', 'resolved']).nullable().exactOptional(),
        target_id: z.uuid().nullable().exactOptional(),
        target_type: z.literal('payment_order').nullable().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(HoldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHolds: t.procedure
    .input(
      z.object({
        metadata: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Additional metadata for the hold' })
          .exactOptional(),
        reason: z
          .string()
          .nullable()
          .meta({ description: 'The reason for the hold' })
          .exactOptional(),
        status: z.literal('active').meta({ description: 'The status of the hold' }),
        target_id: z.uuid().meta({ description: 'The ID of the target to hold' }),
        target_type: z.literal('payment_order').meta({ description: 'The type of target to hold' }),
      }),
    )
    .output(HoldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHoldsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(HoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiHoldsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        resolution: z
          .string()
          .nullable()
          .meta({ description: 'The resolution of the hold' })
          .exactOptional(),
        status: z.literal('resolved').meta({ description: 'The new status of the hold' }),
      }),
    )
    .output(HoldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentifications: t.procedure
    .input(StandaloneIdentificationCreateRequestSchema)
    .output(IdentificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentificationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IdentificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentificationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        expiration_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The date when the Identification is no longer considered valid by the issuing authority.',
          })
          .exactOptional(),
        id_number: z
          .string()
          .meta({ description: 'The ID number of identification document.' })
          .exactOptional(),
        id_type: z
          .enum([
            'ad_nrt',
            'ae_eid',
            'ae_trn',
            'ag_tin',
            'ai_tin',
            'al_nid',
            'al_nipt',
            'am_tin',
            'ao_nif',
            'ar_cuil',
            'ar_cuit',
            'at_atin',
            'at_vat',
            'au_abn',
            'au_tfn',
            'aw_tin',
            'az_pin',
            'bb_tin',
            'bd_tin',
            'be_ent',
            'be_nrn',
            'bf_ifu',
            'bg_egn',
            'bh_cpr',
            'bh_vat',
            'bj_ifu',
            'bo_nit',
            'br_cnpj',
            'br_cpf',
            'bs_tin',
            'bt_bin',
            'bw_tin',
            'bz_tin',
            'ca_bn',
            'ca_sin',
            'ch_ahv',
            'ch_uid',
            'ci_ncc',
            'cl_run',
            'cl_rut',
            'cm_niu',
            'co_cedulas',
            'co_nit',
            'cr_cpf',
            'cw_crib',
            'cy_tin',
            'cz_ico',
            'cz_rc',
            'de_stid',
            'de_stnr',
            'de_vat',
            'dk_cpr',
            'dk_cvr',
            'dm_tin',
            'do_cedula',
            'do_rnc',
            'drivers_license',
            'ec_ruc',
            'ee_ik',
            'ee_rk',
            'es_nie',
            'es_nif',
            'fi_hetu',
            'fi_ytj',
            'fj_tin',
            'fo_ptal',
            'fr_nif',
            'fr_siren',
            'fr_vat',
            'gb_nino',
            'gb_utr',
            'gb_vat',
            'gd_tin',
            'ge_ic',
            'ge_pn',
            'ge_tin',
            'generic_international',
            'gg_sin',
            'gh_pin',
            'gh_tin',
            'gi_trn',
            'gl_cpr',
            'gl_ger',
            'gm_tin',
            'gr_vat',
            'gt_nit',
            'hk_brn',
            'hk_hkid',
            'hn_id',
            'hn_rtn',
            'hr_oib',
            'hu_adj',
            'hu_anum',
            'id_nik',
            'id_npwp',
            'ie_pps',
            'ie_trn',
            'il_cn',
            'il_pin',
            'im_trn',
            'in_lei',
            'is_knt',
            'it_cf',
            'it_piva',
            'je_ssn',
            'je_tin',
            'jm_trn',
            'jo_tin',
            'jp_hb',
            'jp_mn',
            'ke_pin',
            'kg_pin',
            'kn_tin',
            'kr_brn',
            'kr_crn',
            'kr_rrn',
            'kw_cid',
            'kz_bin',
            'kz_iin',
            'la_tin',
            'lc_tin',
            'li_peid',
            'lk_tin',
            'ls_tin',
            'lt_ak',
            'lt_jak',
            'lu_mtc',
            'lu_vat',
            'lv_pk',
            'lv_rn',
            'md_idnp',
            'me_jmbg',
            'me_pib',
            'mg_nif',
            'mh_ssn',
            'mo_bir',
            'mo_tin_b',
            'mo_tin_i',
            'mr_nif',
            'mt_tin',
            'mt_vat',
            'mu_tan',
            'mw_tpin',
            'mx_curp',
            'mx_ine',
            'mx_rfc',
            'my_npc',
            'my_nric',
            'my_tin_b',
            'mz_nuit',
            'na_tin',
            'national_id',
            'nl_bsn',
            'nl_btw',
            'nl_rsin',
            'no_fdn',
            'no_mva',
            'no_orgnr',
            'nr_tin',
            'nz_ird',
            'om_cid',
            'pa_cedula',
            'pa_ruc',
            'passport',
            'pe_ruc',
            'pg_tin',
            'ph_tin',
            'pl_nip',
            'pl_pesel',
            'pt_nif',
            'py_ruc',
            'qa_qid',
            'qa_tin',
            'ro_cnp',
            'ro_cui',
            'rw_tin',
            'sa_tin',
            'sa_vat',
            'se_orgnr',
            'se_pnmr',
            'sg_fin',
            'sg_nric',
            'sg_uen',
            'si_dav',
            'si_tin',
            'sk_ico',
            'sk_rc',
            'sl_tin',
            'sm_ssi',
            'sz_tin',
            'tg_nif',
            'th_jid',
            'th_pin',
            'tj_inn',
            'to_tin',
            'tr_tckn',
            'tt_bir',
            'tw_nric',
            'tw_ubn',
            'ug_tin',
            'us_ein',
            'us_itin',
            'us_ssn',
            'uy_rut',
            'uz_inn',
            'uz_pin',
            'vn_tin',
            'za_trn',
            'za_vat',
            'zm_tpin',
          ])
          .meta({ description: 'The type of ID number.' })
          .exactOptional(),
        issuing_country: z
          .string()
          .nullable()
          .meta({
            description:
              'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
          })
          .exactOptional(),
        issuing_region: z
          .string()
          .nullable()
          .meta({ description: 'The region in which the identifcation was issued.' })
          .exactOptional(),
      }),
    )
    .output(IdentificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetails: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date_end: z.iso.date().exactOptional(),
        as_of_date_start: z.iso.date().exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        per_page: z.int().exactOptional(),
        status: z.enum(['completed', 'failed', 'held', 'pending', 'returned']).exactOptional(),
        subtype: z.string().exactOptional(),
        type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'check',
            'eft',
            'neft',
            'nz_becs',
            'rtp',
            'sepa',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .exactOptional(),
        virtual_account_id: z.uuid().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(IncomingPaymentDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(IncomingPaymentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIncomingPaymentDetailsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
          })
          .exactOptional(),
      }),
    )
    .output(IncomingPaymentDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccounts: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        currency: CurrencySchema.exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        payment_direction: z.enum(['credit', 'debit']).exactOptional(),
        payment_type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .exactOptional(),
        per_page: z.int().exactOptional(),
        status: z
          .enum(['active', 'pending_activation', 'suspended', 'pending_closure', 'closed'])
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(InternalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccounts: t.procedure
    .input(InternalAccountCreateRequestSchema)
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        allowed_ach_debit_company_ids: z
          .array(z.string().min(1).max(10))
          .nullable()
          .meta({
            description:
              'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
          })
          .exactOptional(),
        contra_ledger_account_id: z
          .string()
          .meta({ description: 'The Contra Ledger Account associated to this account.' })
          .exactOptional(),
        counterparty_id: z
          .string()
          .meta({ description: 'The Counterparty associated to this account.' })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        ledger_account_id: z
          .string()
          .meta({ description: 'The Ledger Account associated to this account.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The nickname for the internal account.' })
          .exactOptional(),
        parent_account_id: z
          .string()
          .meta({ description: 'The parent internal account for this account.' })
          .exactOptional(),
        party_address: AddressRequestSchema.nullable()
          .meta({
            description:
              "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
          })
          .exactOptional(),
        party_type: z
          .enum(['individual', 'business'])
          .nullable()
          .meta({
            description:
              'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
          })
          .exactOptional(),
        status: z
          .literal('pending_closure')
          .meta({
            description:
              'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
          })
          .exactOptional(),
      }),
    )
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsIdRequestClosure: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsInternalAccountIdAccountCapabilitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        internal_account_id: z.string(),
        identifier: z
          .string()
          .meta({
            description:
              'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
          }),
      }),
    )
    .output(AccountCapabilitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      z.object({
        internal_account_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date: z.iso.date().exactOptional(),
        balance_report_type: z
          .enum(['intraday', 'other', 'previous_day', 'real_time'])
          .exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(BalanceReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      z.object({
        internal_account_id: z.uuid(),
        as_of_date: z.iso
          .date()
          .meta({ description: 'The date of the balance report in local time.' }),
        as_of_time: z
          .string()
          .meta({ description: 'The time (24-hour clock) of the balance report in local time.' }),
        balance_report_type: z
          .enum(['intraday', 'other', 'previous_day', 'real_time'])
          .meta({
            description:
              'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
          }),
        balances: z
          .array(BalanceCreateRequestSchema)
          .meta({ description: 'An array of `Balance` objects.' }),
      }),
    )
    .output(BalanceReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(
      z.object({ id: z.union([z.uuid(), z.literal('latest')]), internal_account_id: z.uuid() }),
    )
    .output(BalanceReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(z.object({ id: z.uuid(), internal_account_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoices: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        due_date_end: z.iso.date().exactOptional(),
        due_date_start: z.iso.date().exactOptional(),
        expected_payment_id: z.uuid().exactOptional(),
        number: z.string().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        payment_order_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z
          .enum(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided'])
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoices: t.procedure
    .input(InvoiceCreateRequestSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        contact_details: z
          .array(ContactDetailSchema)
          .meta({
            description: "The invoicer's contact details displayed at the top of the invoice.",
          })
          .exactOptional(),
        counterparty_billing_address: z
          .object({
            country: z
              .string()
              .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: z.string(),
            line2: z.string().exactOptional(),
            locality: z
              .string()
              .meta({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
            postal_code: z.string().meta({ description: 'The postal code of the address.' }),
            region: z
              .string()
              .meta({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
          })
          .nullable()
          .meta({ description: "The counterparty's billing address." })
          .exactOptional(),
        counterparty_id: z
          .string()
          .meta({ description: 'The ID of the counterparty receiving the invoice.' })
          .exactOptional(),
        counterparty_shipping_address: z
          .object({
            country: z
              .string()
              .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: z.string(),
            line2: z.string().exactOptional(),
            locality: z
              .string()
              .meta({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
            postal_code: z.string().meta({ description: 'The postal code of the address.' }),
            region: z
              .string()
              .meta({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
          })
          .nullable()
          .meta({
            description:
              "The counterparty's shipping address where physical goods should be delivered.",
          })
          .exactOptional(),
        currency: CurrencySchema.meta({
          description:
            'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A free-form description of the invoice.' })
          .exactOptional(),
        due_date: z.iso
          .datetime({ offset: true })
          .meta({ description: 'A future date by when the invoice needs to be paid.' })
          .exactOptional(),
        fallback_payment_method: z
          .string()
          .nullable()
          .meta({
            description:
              'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
          })
          .exactOptional(),
        invoice_line_items: z
          .array(InvoiceLineItemCreateRequestSchema)
          .nullable()
          .meta({
            description:
              'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
          })
          .exactOptional(),
        invoicer_address: z
          .object({
            country: z
              .string()
              .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: z.string(),
            line2: z.string().exactOptional(),
            locality: z
              .string()
              .meta({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
            postal_code: z.string().meta({ description: 'The postal code of the address.' }),
            region: z
              .string()
              .meta({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
          })
          .nullable()
          .meta({ description: "The invoice issuer's business address." })
          .exactOptional(),
        invoicer_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the issuer for the invoice. Defaults to the name of the Organization.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        notification_email_addresses: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
          })
          .exactOptional(),
        notifications_enabled: z
          .boolean()
          .meta({
            description:
              'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
          })
          .exactOptional(),
        originating_account_id: z
          .string()
          .meta({ description: 'The ID of the internal account the invoice should be paid to.' })
          .exactOptional(),
        payment_effective_date: z.iso
          .date()
          .meta({
            description:
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
          })
          .exactOptional(),
        payment_method: z
          .enum(['ui', 'manual', 'automatic'])
          .meta({
            description:
              "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
          })
          .exactOptional(),
        payment_type: PaymentOrderTypeSchema.exactOptional(),
        receiving_account_id: z
          .uuid()
          .meta({ description: 'The receiving account ID. Can be an `external_account`.' })
          .exactOptional(),
        recipient_email: z
          .string()
          .nullable()
          .meta({
            description:
              "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
          })
          .exactOptional(),
        recipient_name: z
          .string()
          .nullable()
          .meta({
            description:
              "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
          })
          .exactOptional(),
        remind_after_overdue_days: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
          })
          .exactOptional(),
        virtual_account_id: z
          .uuid()
          .nullable()
          .meta({ description: 'The ID of the virtual account the invoice should be paid to.' })
          .exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiInvoicesIdPaymentOrdersPaymentOrderId: t.procedure
    .input(z.object({ id: z.string(), payment_order_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      z.object({
        invoice_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(InvoiceLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      z.object({
        invoice_id: z.uuid(),
        description: z
          .string()
          .meta({ description: 'An optional free-form description of the line item.' })
          .exactOptional(),
        direction: z
          .string()
          .meta({
            description:
              "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the line item, typically a product or SKU name.' }),
        quantity: z
          .int()
          .meta({
            description:
              'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
          })
          .exactOptional(),
        unit_amount: z
          .int()
          .meta({
            description:
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
          }),
        unit_amount_decimal: z
          .string()
          .meta({
            description:
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(z.object({ id: z.uuid(), invoice_id: z.uuid() }))
    .output(InvoiceLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(z.object({ id: z.uuid(), invoice_id: z.uuid() }))
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        invoice_id: z.uuid(),
        description: z
          .string()
          .meta({ description: 'An optional free-form description of the line item.' })
          .exactOptional(),
        direction: z
          .string()
          .meta({
            description:
              "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the line item, typically a product or SKU name.' })
          .exactOptional(),
        quantity: z
          .int()
          .meta({
            description:
              'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
          })
          .exactOptional(),
        unit_amount: z
          .int()
          .meta({
            description:
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
          })
          .exactOptional(),
        unit_amount_decimal: z
          .string()
          .meta({
            description:
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
          })
          .exactOptional(),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntries: t.procedure
    .input(
      z.object({
        journal_report_id: z.uuid(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntriesId: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJournalReports: t.procedure
    .input(z.object({ status: z.enum(['draft', 'published', 'ready']).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalReportsId: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiJournalReportsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        metadata: z.object({}).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSources: t.procedure
    .input(
      z.object({
        journal_entry_id: z.uuid().exactOptional(),
        journal_report_id: z.uuid().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        source_id: z.uuid().exactOptional(),
        source_type: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSourcesId: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLedgerAccountBalanceMonitors: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountBalanceMonitorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountBalanceMonitors: t.procedure
    .input(LedgerAccountBalanceMonitorCreateRequestSchema)
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerAccountBalanceMonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .meta({ description: 'An optional, free-form description for internal use.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
      }),
    )
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategories: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        balances: z
          .strictObject({ effective_at: z.iso.datetime({ offset: true }).exactOptional() })
          .exactOptional(),
        currency: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        parent_ledger_account_category_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        'name[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountCategories: t.procedure
    .input(LedgerAccountCategoryCreateRequestSchema)
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategoriesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        balances: z
          .strictObject({
            as_of_date: z.iso.date().exactOptional(),
            effective_at: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountCategoriesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'The description of the ledger account category.' })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the ledger account category.' })
          .exactOptional(),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(z.object({ id: z.uuid(), sub_category_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(z.object({ id: z.uuid(), sub_category_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(z.object({ id: z.uuid(), ledger_account_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(z.object({ id: z.uuid(), ledger_account_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlements: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        settled_ledger_account_id: z.uuid().exactOptional(),
        settlement_entry_direction: z.string().exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountSettlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountSettlements: t.procedure
    .input(LedgerAccountSettlementCreateRequestSchema)
    .output(LedgerAccountSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlementsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerAccountSettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'The description of the ledger account settlement.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        skip_settlement_ledger_transaction: z
          .boolean()
          .nullable()
          .meta({
            description:
              'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
          })
          .exactOptional(),
        status: z
          .enum(['posted', 'archived'])
          .meta({
            description:
              'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
          })
          .exactOptional(),
      }),
    )
    .output(LedgerAccountSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      z.object({
        id: z.string(),
        ledger_entry_ids: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      z.object({
        id: z.string(),
        ledger_entry_ids: z
          .array(z.uuid())
          .nullable()
          .meta({
            description:
              'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountStatements: t.procedure
    .input(LedgerAccountStatementCreateRequestSchema)
    .output(LedgerAccountStatementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountStatementsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerAccountStatementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccounts: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        available_balance_amount: z
          .strictObject({
            eq: z.int().exactOptional(),
            gt: z.int().exactOptional(),
            gte: z.int().exactOptional(),
            lt: z.int().exactOptional(),
            lte: z.int().exactOptional(),
            not_eq: z.int().exactOptional(),
          })
          .exactOptional(),
        balances: z
          .strictObject({
            as_of_date: z.iso.date().exactOptional(),
            effective_at: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        currency: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        normal_balance: z.enum(['credit', 'debit']).exactOptional(),
        pending_balance_amount: z
          .strictObject({
            eq: z.int().exactOptional(),
            gt: z.int().exactOptional(),
            gte: z.int().exactOptional(),
            lt: z.int().exactOptional(),
            lte: z.int().exactOptional(),
            not_eq: z.int().exactOptional(),
          })
          .exactOptional(),
        per_page: z.int().exactOptional(),
        posted_balance_amount: z
          .strictObject({
            eq: z.int().exactOptional(),
            gt: z.int().exactOptional(),
            gte: z.int().exactOptional(),
            lt: z.int().exactOptional(),
            lte: z.int().exactOptional(),
            not_eq: z.int().exactOptional(),
          })
          .exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        'name[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccounts: t.procedure
    .input(LedgerAccountCreateRequestSchema)
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        balances: z
          .strictObject({
            as_of_date: z.iso.date().exactOptional(),
            as_of_lock_version: z.int().exactOptional(),
            effective_at: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(LedgerAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'The description of the ledger account.' })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the ledger account.' }).exactOptional(),
      }),
    )
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntries: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        amount: z
          .object({
            eq: z.int().exactOptional(),
            gt: z.int().exactOptional(),
            gte: z.int().exactOptional(),
            lt: z.int().exactOptional(),
            lte: z.int().exactOptional(),
          })
          .exactOptional(),
        as_of_lock_version: z.int().exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        effective_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        effective_date: z.record(z.string(), z.iso.date()).exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_account_lock_version: z.record(z.string(), z.int()).exactOptional(),
        ledger_account_payout_id: z.uuid().exactOptional(),
        ledger_account_settlement_id: z.uuid().exactOptional(),
        ledger_account_statement_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        order_by: z
          .strictObject({
            created_at: z.enum(['asc', 'desc']).exactOptional(),
            effective_at: z.enum(['asc', 'desc']).exactOptional(),
          })
          .exactOptional(),
        per_page: z.int().exactOptional(),
        show_balances: z.boolean().exactOptional(),
        show_deleted: z.boolean().exactOptional(),
        status: z.enum(['pending', 'posted', 'archived']).exactOptional(),
        'status[]': z.array(z.enum(['pending', 'posted', 'archived'])).exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntriesId: t.procedure
    .input(z.object({ id: z.uuid(), show_balances: z.boolean().exactOptional() }))
    .output(LedgerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerEntriesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
      }),
    )
    .output(LedgerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionVersions: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        ledger_account_statement_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        version: z.record(z.string(), z.int()).exactOptional(),
      }),
    )
    .output(z.array(LedgerTransactionVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactions: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        amount: z
          .object({
            eq: z.int().exactOptional(),
            gt: z.int().exactOptional(),
            gte: z.int().exactOptional(),
            lt: z.int().exactOptional(),
            lte: z.int().exactOptional(),
          })
          .exactOptional(),
        effective_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        effective_date: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_account_settlement_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        ledgerable_id: z.uuid().exactOptional(),
        ledgerable_type: z
          .enum([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ])
          .exactOptional(),
        order_by: z
          .strictObject({
            created_at: z.enum(['asc', 'desc']).exactOptional(),
            effective_at: z.enum(['asc', 'desc']).exactOptional(),
          })
          .exactOptional(),
        partially_posts_ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        posted_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        reverses_ledger_transaction_id: z.uuid().exactOptional(),
        status: z
          .xor([
            z.enum(['pending', 'posted', 'archived']),
            z.array(z.enum(['pending', 'posted', 'archived'])),
          ])
          .exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactions: t.procedure
    .input(LedgerTransactionCreateRequestSchema)
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LedgerTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerTransactionsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'An optional description for internal use.' })
          .exactOptional(),
        effective_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
          })
          .exactOptional(),
        ledger_entries: z
          .array(LedgerEntryCreateRequestSchema)
          .meta({ description: 'An array of ledger entry objects.' })
          .exactOptional(),
        ledgerable_id: z
          .uuid()
          .meta({
            description:
              'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
          })
          .exactOptional(),
        ledgerable_type: z
          .enum([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ])
          .meta({
            description:
              'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        status: z
          .enum(['archived', 'pending', 'posted'])
          .meta({ description: 'To post a ledger transaction at creation, use `posted`.' })
          .exactOptional(),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdPartialPost: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .meta({
            description:
              'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
          })
          .exactOptional(),
        effective_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        posted_ledger_entries: z
          .array(LedgerEntryPartialPostCreateRequestSchema)
          .meta({
            description:
              'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
          }),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdReversal: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .meta({
            description:
              'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
          })
          .exactOptional(),
        effective_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'Must be unique within the ledger.' })
          .exactOptional(),
        ledgerable_id: z
          .uuid()
          .meta({
            description:
              "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
          })
          .exactOptional(),
        ledgerable_type: z
          .enum([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ])
          .meta({
            description:
              "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        status: z
          .enum(['archived', 'pending', 'posted'])
          .meta({
            description:
              'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
          })
          .exactOptional(),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsIdVersions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        per_page: z.int().exactOptional(),
        version: z.record(z.string(), z.int()).exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerTransactionVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgers: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LedgerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgers: t.procedure
    .input(LedgerCreateRequestSchema)
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgersId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'An optional free-form description for internal use.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the ledger.' }).exactOptional(),
      }),
    )
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntities: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_type: z.enum(['business', 'individual']).exactOptional(),
        per_page: z.int().exactOptional(),
        show_deleted: z.string().exactOptional(),
        status: z.enum(['pending', 'draft', 'active', 'suspended', 'denied']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(LegalEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLegalEntities: t.procedure
    .input(LegalEntityCreateRequestSchema)
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntitiesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLegalEntitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        addresses: z
          .array(LegalEntityAddressCreateRequestSchema)
          .meta({ description: 'A list of addresses for the entity.' })
          .exactOptional(),
        bank_settings: LegalEntityBankSettingSchema.nullable().exactOptional(),
        business_description: z
          .string()
          .nullable()
          .meta({ description: 'A description of the business.' })
          .exactOptional(),
        business_designation: z
          .enum(['exempt_financial_institution', 'non_operating_business'])
          .nullable()
          .meta({ description: 'Legal designation associated with the business.' })
          .exactOptional(),
        business_name: z
          .string()
          .nullable()
          .meta({ description: "The business's legal business name." })
          .exactOptional(),
        citizenship_country: z
          .string()
          .nullable()
          .meta({ description: 'The country of citizenship for an individual.' })
          .exactOptional(),
        country_of_incorporation: z
          .string()
          .nullable()
          .meta({
            description:
              'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
            examples: ['US'],
          })
          .exactOptional(),
        date_formed: z.iso
          .date()
          .nullable()
          .meta({ description: "A business's formation date (YYYY-MM-DD)." })
          .exactOptional(),
        date_of_birth: z.iso
          .date()
          .nullable()
          .meta({ description: "An individual's date of birth (YYYY-MM-DD)." })
          .exactOptional(),
        doing_business_as_names: z
          .array(
            z
              .string()
              .meta({
                description:
                  'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
              }),
          )
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({ description: "The entity's primary email." })
          .exactOptional(),
        expected_activity_volume: z
          .int()
          .nullable()
          .meta({ description: 'Monthly expected transaction volume in USD.' })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: "An individual's first name." })
          .exactOptional(),
        identifications: z
          .array(IdentificationCreateRequestSchema)
          .meta({ description: 'A list of identifications for the legal entity.' })
          .exactOptional(),
        industry_classifications: z
          .array(LegalEntityIndustryClassificationSchema)
          .meta({ description: 'A list of industry classifications for the legal entity.' })
          .exactOptional(),
        intended_use: z
          .string()
          .nullable()
          .meta({ description: 'A description of the intended use of the legal entity.' })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: "An individual's last name." })
          .exactOptional(),
        legal_structure: z
          .enum(['corporation', 'llc', 'non_profit', 'partnership', 'sole_proprietorship', 'trust'])
          .nullable()
          .meta({ description: "The business's legal structure." })
          .exactOptional(),
        listed_exchange: z
          .string()
          .nullable()
          .meta({ description: 'ISO 10383 market identifier code.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        middle_name: z
          .string()
          .nullable()
          .meta({ description: "An individual's middle name." })
          .exactOptional(),
        operating_jurisdictions: z
          .array(z.string())
          .meta({
            description:
              'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
            examples: [['US', 'CA']],
          })
          .exactOptional(),
        phone_numbers: z
          .array(
            z
              .object({
                phone_number: z
                  .string()
                  .meta({
                    description:
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A list of phone numbers in E.164 format.' }),
          )
          .exactOptional(),
        politically_exposed_person: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the individual is a politically exposed person.' })
          .exactOptional(),
        preferred_name: z
          .string()
          .nullable()
          .meta({ description: "An individual's preferred name." })
          .exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ description: "An individual's prefix." })
          .exactOptional(),
        primary_social_media_sites: z
          .array(z.string())
          .meta({ description: "A list of the entity's primary social media URLs." })
          .exactOptional(),
        regulators: z
          .array(LegalEntityRegulatorSchema)
          .nullable()
          .meta({ description: 'Array of regulatory bodies overseeing this institution.' })
          .exactOptional(),
        risk_rating: z
          .enum(['low', 'medium', 'high'])
          .nullable()
          .meta({ description: 'The risk rating of the legal entity. One of low, medium, high.' })
          .exactOptional(),
        service_provider_legal_entity_id: z
          .uuid()
          .nullable()
          .meta({
            description: 'The UUID of the parent legal entity in the service provider tree.',
          })
          .exactOptional(),
        status: z
          .literal('pending')
          .meta({
            description:
              'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
          })
          .exactOptional(),
        suffix: z
          .string()
          .nullable()
          .meta({ description: "An individual's suffix." })
          .exactOptional(),
        terms_of_use: z
          .object({
            accepted_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              })
              .exactOptional(),
            ip_address: z
              .string()
              .meta({
                description:
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Acceptance of terms of use by the legal entity.' })
          .exactOptional(),
        third_party_verification: ThirdPartyVerificationSchema.nullable()
          .meta({
            description: 'Deprecated. Use `third_party_verifications` instead.',
            deprecated: true,
          })
          .exactOptional(),
        third_party_verifications: z
          .array(ThirdPartyVerificationSchema)
          .meta({ description: 'A list of third-party verifications run by external vendors.' })
          .exactOptional(),
        ticker_symbol: z
          .string()
          .nullable()
          .meta({ description: 'Stock ticker symbol for publicly traded companies.' })
          .exactOptional(),
        wealth_and_employment_details:
          LegalEntityWealthEmploymentDetailSchema.nullable().exactOptional(),
        website: z
          .string()
          .nullable()
          .meta({ description: "The entity's primary website URL." })
          .exactOptional(),
      }),
    )
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLegalEntityAssociations: t.procedure
    .input(LegalEntityAssociationCreateRequestSchema)
    .output(LegalEntityAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLegalEntityAssociationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LegalEntityAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActions: t.procedure
    .input(
      z.object({
        actionable_id: z.uuid().exactOptional(),
        actionable_type: z.string().exactOptional(),
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z
          .object({
            eq: z.iso.datetime({ offset: true }).exactOptional(),
            gt: z.iso.datetime({ offset: true }).exactOptional(),
            gte: z.iso.datetime({ offset: true }).exactOptional(),
            lt: z.iso.datetime({ offset: true }).exactOptional(),
            lte: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        status: z
          .enum([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ])
          .exactOptional(),
        type: z.enum(['void', 'stop', 'issue']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(PaymentActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentActions: t.procedure
    .input(PaymentActionCreateRequestSchema)
    .output(PaymentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PaymentActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentActionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z
          .enum([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ])
          .meta({
            description:
              'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
          }),
      }),
    )
    .output(PaymentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlows: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        client_token: z.string().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        payment_order_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        receiving_account_id: z.uuid().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(z.array(PaymentFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentFlows: t.procedure
    .input(PaymentFlowCreateRequestSchema)
    .output(PaymentFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlowsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PaymentFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentFlowsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        status: z
          .literal('cancelled')
          .meta({
            description:
              'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
          }),
      }),
    )
    .output(PaymentFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrders: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_end: z.iso.date().exactOptional(),
        created_at_start: z.iso.date().exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        effective_date_end: z.iso.date().exactOptional(),
        effective_date_start: z.iso.date().exactOptional(),
        external_id: z.string().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        priority: z.enum(['high', 'normal']).exactOptional(),
        process_after_end: z.iso.datetime({ offset: true }).exactOptional(),
        process_after_start: z.iso.datetime({ offset: true }).exactOptional(),
        reference_number: z.string().exactOptional(),
        status: z
          .enum([
            'approved',
            'cancelled',
            'completed',
            'denied',
            'failed',
            'held',
            'needs_approval',
            'pending',
            'processing',
            'returned',
            'reversed',
            'sent',
            'stopped',
          ])
          .exactOptional(),
        transaction_id: z.uuid().exactOptional(),
        type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(PaymentOrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrders: t.procedure
    .input(PaymentOrderCreateRequestSchema)
    .output(PaymentOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersCreateAsync: t.procedure
    .input(PaymentOrderAsyncCreateRequestSchema)
    .output(AsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PaymentOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentOrdersId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        accounting: AccountingSchema.exactOptional(),
        accounting_category_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
            deprecated: true,
          })
          .exactOptional(),
        accounting_ledger_class_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
            deprecated: true,
          })
          .exactOptional(),
        amount: z
          .int()
          .meta({
            description:
              "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
          })
          .exactOptional(),
        charge_bearer: z
          .enum(['shared', 'sender', 'receiver'])
          .nullable()
          .meta({
            description:
              'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
          })
          .exactOptional(),
        counterparty_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Required when receiving_account_id is passed the ID of an external account.',
          })
          .exactOptional(),
        currency: CurrencySchema.meta({
          description: 'Defaults to the currency of the originating account.',
        }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'An optional description for internal use.' })
          .exactOptional(),
        direction: z
          .enum(['credit', 'debit'])
          .meta({
            description:
              "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
          })
          .exactOptional(),
        effective_date: z.iso
          .date()
          .meta({
            description:
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
          })
          .exactOptional(),
        end_to_end_id: z
          .string()
          .nullable()
          .meta({
            description:
              'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'RFP payments require an expires_at. This value must be past the effective_date.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        fallback_type: z
          .literal('ach')
          .meta({
            description:
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
          })
          .exactOptional(),
        foreign_exchange_contract: z
          .string()
          .nullable()
          .meta({
            description:
              'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
          })
          .exactOptional(),
        foreign_exchange_indicator: z
          .enum(['fixed_to_variable', 'variable_to_fixed'])
          .nullable()
          .meta({
            description:
              'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
          })
          .exactOptional(),
        line_items: z
          .array(LineItemRequestSchema)
          .meta({
            description:
              'An array of line items that must sum up to the amount of the payment order.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        nsf_protected: z
          .boolean()
          .meta({
            description:
              'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
          })
          .exactOptional(),
        originating_account_id: z
          .uuid()
          .meta({ description: "The ID of one of your organization's internal accounts." })
          .exactOptional(),
        originating_party_address: z
          .object({
            country: z
              .string()
              .nullable()
              .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
              .exactOptional(),
            line1: z.string().nullable().exactOptional(),
            line2: z.string().nullable().exactOptional(),
            locality: z
              .string()
              .nullable()
              .meta({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              })
              .exactOptional(),
            postal_code: z
              .string()
              .nullable()
              .meta({ description: 'The postal code of the address.' })
              .exactOptional(),
            region: z
              .string()
              .nullable()
              .meta({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          })
          .exactOptional(),
        originating_party_name: z
          .string()
          .nullable()
          .meta({
            description:
              "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
          })
          .exactOptional(),
        originating_secondary_party_name: z
          .string()
          .max(35)
          .nullable()
          .meta({
            description:
              "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
          })
          .exactOptional(),
        priority: z
          .enum(['high', 'normal'])
          .meta({
            description:
              'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
          })
          .exactOptional(),
        process_after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
          })
          .exactOptional(),
        purpose: z
          .string()
          .nullable()
          .meta({
            description:
              'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
          })
          .exactOptional(),
        receiving_account: z
          .object({
            account_details: z
              .array(
                z.object({
                  account_number: z.string(),
                  account_number_type: z
                    .enum([
                      'arbitrum_address',
                      'au_number',
                      'avalanche_address',
                      'base_address',
                      'card_token',
                      'clabe',
                      'ethereum_address',
                      'hk_number',
                      'iban',
                      'id_number',
                      'nz_number',
                      'other',
                      'polygon_address',
                      'sg_number',
                      'solana_address',
                    ])
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            account_type: ExternalAccountTypeSchema.exactOptional(),
            contact_details: z.array(ContactDetailCreateRequestSchema).exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An optional user-defined 180 character unique identifier.' })
              .exactOptional(),
            ledger_account: LedgerAccountCreateRequestSchema.meta({
              description:
                'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
            }).exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              })
              .exactOptional(),
            party_address: AddressRequestSchema.meta({
              description: 'Required if receiving wire payments.',
            }).exactOptional(),
            party_identifier: z.string().exactOptional(),
            party_name: z
              .string()
              .meta({
                description:
                  "If this value isn't provided, it will be inherited from the counterparty's name.",
              })
              .exactOptional(),
            party_type: z
              .enum(['business', 'individual'])
              .nullable()
              .meta({ description: 'Either `individual` or `business`.' })
              .exactOptional(),
            plaid_processor_token: z
              .string()
              .meta({
                description:
                  "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
              })
              .exactOptional(),
            routing_details: z
              .array(
                z.object({
                  payment_type: z
                    .enum([
                      'ach',
                      'au_becs',
                      'bacs',
                      'book',
                      'card',
                      'chats',
                      'check',
                      'cross_border',
                      'dk_nets',
                      'eft',
                      'gb_fps',
                      'masav',
                      'mx_ccen',
                      'neft',
                      'nics',
                      'nz_becs',
                      'pl_elixir',
                      'rtp',
                      'se_bankgirot',
                      'sepa',
                      'sg_giro',
                      'sic',
                      'stablecoin',
                      'wire',
                      'zengin',
                    ])
                    .exactOptional(),
                  routing_number: z.string(),
                  routing_number_type: z.enum([
                    'aba',
                    'au_bsb',
                    'br_codigo',
                    'ca_cpa',
                    'chips',
                    'cnaps',
                    'dk_interbank_clearing_code',
                    'gb_sort_code',
                    'hk_interbank_clearing_code',
                    'il_bank_code',
                    'in_ifsc',
                    'jp_zengin_code',
                    'my_branch_code',
                    'mx_bank_identifier',
                    'nz_national_clearing_code',
                    'pl_national_clearing_code',
                    'se_bankgiro_clearing_code',
                    'sg_interbank_clearing_code',
                    'swift',
                    'vasp',
                    'za_national_clearing_code',
                  ]),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
          })
          .exactOptional(),
        receiving_account_id: z
          .uuid()
          .meta({
            description:
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
          })
          .exactOptional(),
        reconciliation_status: z
          .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
          .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
          .exactOptional(),
        remittance_information: z
          .string()
          .nullable()
          .meta({
            description:
              'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
          })
          .exactOptional(),
        send_remittance_advice: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
          })
          .exactOptional(),
        statement_descriptor: z
          .string()
          .nullable()
          .meta({
            description:
              "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
          })
          .exactOptional(),
        status: z
          .enum([
            'approved',
            'cancelled',
            'completed',
            'denied',
            'failed',
            'held',
            'needs_approval',
            'pending',
            'processing',
            'returned',
            'reversed',
            'sent',
            'stopped',
          ])
          .meta({
            description:
              'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
          })
          .exactOptional(),
        subtype: PaymentOrderSubtypeSchema.exactOptional(),
        type: PaymentOrderTypeSchema.exactOptional(),
        ultimate_originating_party_identifier: z
          .string()
          .nullable()
          .meta({
            description:
              'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
          })
          .exactOptional(),
        ultimate_originating_party_name: z
          .string()
          .nullable()
          .meta({
            description:
              'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
          })
          .exactOptional(),
        ultimate_receiving_party_identifier: z
          .string()
          .nullable()
          .meta({
            description:
              'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
          })
          .exactOptional(),
        ultimate_receiving_party_name: z
          .string()
          .nullable()
          .meta({
            description:
              'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
          })
          .exactOptional(),
      }),
    )
    .output(PaymentOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      z.object({
        payment_order_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ReversalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      z.object({
        payment_order_id: z
          .uuid()
          .meta({ description: 'The id of the payment order being reversed.' }),
        ledger_transaction: LedgerTransactionCreateRequestSchema.meta({
          description:
            'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
        }).exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        reason: z
          .enum([
            'duplicate',
            'incorrect_amount',
            'incorrect_receiving_account',
            'date_earlier_than_intended',
            'date_later_than_intended',
          ])
          .meta({
            description:
              'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
          }),
      }),
    )
    .output(ReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversalsReversalId: t.procedure
    .input(z.object({ payment_order_id: z.uuid(), reversal_id: z.uuid() }))
    .output(ReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferences: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        reference_number: z.string().exactOptional(),
        referenceable_id: z.uuid().exactOptional(),
        referenceable_type: z
          .enum(['payment_order', 'return', 'reversal', 'incoming_payment_detail', 'transaction'])
          .exactOptional(),
      }),
    )
    .output(z.array(PaymentReferenceObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferencesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PaymentReferenceObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPing: t.procedure.output(PingResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReturns: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        returnable_id: z.uuid().exactOptional(),
        returnable_type: z
          .enum(['incoming_payment_detail', 'payment_order', 'return', 'reversal'])
          .exactOptional(),
      }),
    )
    .output(z.array(ReturnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReturns: t.procedure
    .input(ReturnCreateRequestSchema)
    .output(ReturnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReturnsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsCasesIdResolve: t.procedure
    .input(
      z.object({
        id: z.string(),
        category: z
          .enum([
            'onboarding.proof_of_address_failure',
            'onboarding.business_registry_verification_failure',
            'onboarding.tin_check_failure',
            'onboarding.ssn_check_failure',
            'onboarding.database_failure',
          ])
          .exactOptional(),
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSimulationsIncomingPaymentDetailsCreateAsync: t.procedure
    .input(IncomingPaymentDetailCreateRequestSchema)
    .output(IncomingPaymentDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsLegalEntitiesIdUpdateStatus: t.procedure
    .input(
      z.object({
        id: z.string(),
        status: z
          .enum(['active', 'suspended', 'denied'])
          .meta({
            description:
              'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
          }),
      }),
    )
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItems: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        id: z.record(z.string(), z.uuid()).exactOptional(),
        per_page: z.int().exactOptional(),
        transaction_id: z.uuid().exactOptional(),
        type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
      }),
    )
    .output(z.array(TransactionLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransactionLineItems: t.procedure
    .input(TransactionLineItemCreateRequestSchema)
    .output(TransactionLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItemsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TransactionLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionLineItemsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransactions: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date_end: z.iso.date().exactOptional(),
        as_of_date_start: z.iso.date().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        description: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        payment_type: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        posted: z.boolean().exactOptional(),
        vendor_id: z.string().exactOptional(),
        virtual_account_id: z.uuid().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransactions: t.procedure
    .input(TransactionCreateRequestSchema)
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiTransactionsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
          })
          .exactOptional(),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsTransactionIdLineItems: t.procedure
    .input(
      z.object({
        transaction_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
        type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
      }),
    )
    .output(z.array(TransactionLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiValidationsRoutingNumbers: t.procedure
    .input(
      z.object({
        routing_number: z.string(),
        routing_number_type: z.enum([
          'aba',
          'au_bsb',
          'br_codigo',
          'ca_cpa',
          'chips',
          'cnaps',
          'dk_interbank_clearing_code',
          'gb_sort_code',
          'hk_interbank_clearing_code',
          'il_bank_code',
          'in_ifsc',
          'jp_zengin_code',
          'mx_bank_identifier',
          'my_branch_code',
          'nz_national_clearing_code',
          'pl_national_clearing_code',
          'se_bankgiro_clearing_code',
          'sg_interbank_clearing_code',
          'swift',
          'vasp',
          'za_national_clearing_code',
        ]),
      }),
    )
    .output(RoutingNumberLookupRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccountSettings: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        external_id: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(VirtualAccountSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualAccountSettings: t.procedure
    .input(VirtualAccountSettingCreateRequestSchema)
    .output(VirtualAccountSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccounts: t.procedure
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_id: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z.int().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .output(z.array(VirtualAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualAccounts: t.procedure
    .input(VirtualAccountCreateRequestSchema)
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccountsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(VirtualAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVirtualAccountsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVirtualAccountsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        counterparty_id: z.uuid().exactOptional(),
        ledger_account_id: z
          .uuid()
          .meta({
            description: "The ledger account that you'd like to link to the virtual account.",
          })
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        name: z.string().nullable().exactOptional(),
        party_address: AddressRequestSchema.nullable()
          .meta({
            description:
              "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
          })
          .exactOptional(),
      }),
    )
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        accounts_type: AccountsTypeSchema,
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(AccountDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        account_number: z
          .string()
          .meta({ description: 'The account number for the bank account.' }),
        account_number_type: z
          .enum([
            'arbitrum_address',
            'au_number',
            'avalanche_address',
            'base_address',
            'card_token',
            'clabe',
            'ethereum_address',
            'hk_number',
            'iban',
            'id_number',
            'nz_number',
            'other',
            'polygon_address',
            'sg_number',
            'solana_address',
          ])
          .meta({
            description:
              'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
          })
          .exactOptional(),
      }),
    )
    .output(AccountDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }))
    .output(AccountDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        id: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        accounts_type: AccountsTypeSchema,
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(RoutingDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        payment_type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .nullable()
          .meta({
            description:
              'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
          })
          .exactOptional(),
        routing_number: z.string().meta({ description: 'The routing number of the bank.' }),
        routing_number_type: z
          .enum([
            'aba',
            'au_bsb',
            'br_codigo',
            'ca_cpa',
            'chips',
            'cnaps',
            'dk_interbank_clearing_code',
            'gb_sort_code',
            'hk_interbank_clearing_code',
            'il_bank_code',
            'in_ifsc',
            'jp_zengin_code',
            'mx_bank_identifier',
            'my_branch_code',
            'nz_national_clearing_code',
            'pl_national_clearing_code',
            'se_bankgiro_clearing_code',
            'sg_interbank_clearing_code',
            'swift',
            'vasp',
            'za_national_clearing_code',
          ])
          .meta({
            description:
              'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
          }),
      }),
    )
    .output(RoutingDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }))
    .output(RoutingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        id: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
        after_cursor: z.string().nullable().exactOptional(),
        document_type: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsId: t.procedure
    .input(
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
        id: z.uuid(),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsIdDownload: t.procedure
    .input(
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
        id: z.uuid(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItems: t.procedure
    .input(
      z.object({
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(LineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
      }),
    )
    .output(LineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
