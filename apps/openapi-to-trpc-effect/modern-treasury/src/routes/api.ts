import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          client_token: Schema.optionalKey(Schema.String),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          external_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountCollectionFlowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountCollectionFlows: t.procedure
    .input(Schema.toStandardSchemaV1(AccountCollectionFlowCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AccountCollectionFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountCollectionFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(AccountCollectionFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAccountCollectionFlowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          status: Schema.Literal('cancelled').annotate({
            description:
              'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountCollectionFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_type: Schema.optionalKey(Schema.Literals(['create', 'update', 'delete'])),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resource_type: Schema.optionalKey(
            Schema.Literals([
              'payment_order',
              'ledger_account',
              'ledger_transaction',
              'expected_payment',
              'transaction',
              'transaction_line_item',
            ]),
          ),
          status: Schema.optionalKey(Schema.Literals(['pending', 'processing', 'completed'])),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BulkRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkRequests: t.procedure
    .input(Schema.toStandardSchemaV1(BulkRequestCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequestsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BulkRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          entity_type: Schema.optionalKey(
            Schema.Literals([
              'payment_order',
              'ledger_account',
              'ledger_transaction',
              'expected_payment',
              'transaction',
              'transaction_line_item',
              'bulk_error',
            ]),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          request_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          request_type: Schema.optionalKey(Schema.Literal('bulk_request')),
          status: Schema.optionalKey(Schema.Literals(['pending', 'successful', 'failed'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BulkResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResultsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BulkResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.Literals(['open', 'resolved'])),
          subject_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          subject_type: Schema.optionalKey(Schema.Literal('legal_entity')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCasesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          connection_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          legal_entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(
            Schema.Literals(['completed', 'denied', 'failed', 'processing', 'suspended']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConnectionLegalEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnectionLegalEntities: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionLegalEntityCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionLegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConnectionLegalEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConnectionLegalEntitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.optionalKey(
            Schema.Literal('processing').annotate({
              description: 'The status of the connection legal entity.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionLegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          entity: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vendor_customer_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConnectionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterparties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created_at_lower_bound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_upper_bound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          external_id: Schema.optionalKey(Schema.String),
          legal_entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CounterpartySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterparties: t.procedure
    .input(Schema.toStandardSchemaV1(CounterpartyCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(CounterpartySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterpartiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(CounterpartySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCounterpartiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCounterpartiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'A new email for the counterparty.' }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          legal_entity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The id of the legal entity.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new name for the counterparty. Will only update if passed.',
            }),
          ),
          send_remittance_advice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
            }),
          ),
          taxpayer_identifier: Schema.optionalKey(
            Schema.String.annotate({ description: 'Either a valid SSN or EIN.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CounterpartySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterpartiesIdCollectAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          custom_redirect: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
            }),
          ),
          direction: Schema.Literals(['credit', 'debit']).annotate({
            description:
              'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
          }),
          fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).annotate({
              description:
                'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
            }),
          ),
          send_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CounterpartyCollectAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          documentable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          documentable_type: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure.output(Schema.toStandardSchemaV1(DocumentSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDocumentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsIdDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddableFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(
            Schema.Literals(['legal_entity_onboarding', 'account_collection', 'payment']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmbeddableFlowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmbeddableFlows: t.procedure
    .input(Schema.toStandardSchemaV1(EmbeddableFlowCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbeddableFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddableFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(EmbeddableFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmbeddableFlowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          status: Schema.Literal('cancelled').annotate({
            description:
              'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmbeddableFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          event_name: Schema.optionalKey(Schema.String),
          event_time_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          event_time_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resource: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at_lower_bound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_upper_bound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          external_id: Schema.optionalKey(Schema.String),
          internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(
            Schema.Literals(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          updated_at_lower_bound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updated_at_upper_bound: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExpectedPaymentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExpectedPayments: t.procedure
    .input(Schema.toStandardSchemaV1(ExpectedPaymentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ExpectedPaymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPaymentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ExpectedPaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExpectedPaymentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ExpectedPaymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiExpectedPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          amount_lower_bound: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            }),
          ),
          amount_reconciled: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            }),
          ),
          amount_reconciled_direction: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
              description:
                'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
            }),
          ),
          amount_unreconciled: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            }),
          ),
          amount_unreconciled_direction: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
              description:
                'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
            }),
          ),
          amount_upper_bound: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            }),
          ),
          counterparty_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The ID of the counterparty you expect for this payment.',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.NullOr(
              CurrencySchema.annotate({
                description:
                  'Must conform to ISO 4217. Defaults to the currency of the internal account.',
              }),
            ),
          ),
          date_lower_bound: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The earliest date the payment may come in. Format: yyyy-mm-dd',
            }),
          ),
          date_upper_bound: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The latest date the payment may come in. Format: yyyy-mm-dd',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional description for internal use.',
            }),
          ),
          direction: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
              description:
                'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          internal_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The ID of the Internal Account for the expected payment.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          reconciliation_filters: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'The reconciliation filters you have for this payment.',
            }),
          ),
          reconciliation_groups: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: 'The reconciliation groups you have for this payment.',
            }),
          ),
          reconciliation_rule_variables: Schema.optionalKey(
            Schema.Array(ReconciliationRuleVariableSchema).annotate({
              description: 'An array of reconciliation rule variables for this payment.',
            }),
          ),
          remittance_information: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
            }),
          ),
          statement_descriptor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('reconciled')).annotate({
              description:
                "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
            }),
          ),
          type: Schema.optionalKey(ExpectedPaymentTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExpectedPaymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          external_id: Schema.optionalKey(Schema.String),
          party_name: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalAccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiExternalAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          account_type: Schema.optionalKey(ExternalAccountTypeSchema),
          counterparty_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
          ),
          party_address: Schema.optionalKey(Schema.NullOr(AddressRequestSchema)),
          party_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If this value isn't provided, it will be inherited from the counterparty's name.",
            }),
          ),
          party_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
              description: 'Either `individual` or `business`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdCompleteVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          amounts: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt()))
              .check(Schema.isMaxLength(2))
              .annotate({ jsonSchemaExamples: [[2, 4]] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          currency: Schema.optionalKey(
            CurrencySchema.annotate({
              description: 'Defaults to the currency of the originating account.',
            }),
          ),
          fallback_type: Schema.optionalKey(
            Schema.Literal('ach').annotate({
              description:
                'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
            }),
          ),
          originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
          }),
          payment_type: Schema.Literals([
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
          ]).annotate({ description: 'Can be `ach`, `eft`, or `rtp`.' }),
          priority: Schema.optionalKey(
            Schema.Literals(['high', 'normal']).annotate({
              description:
                'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          base_currency: Schema.optionalKey(Schema.String),
          effective_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          effective_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          target_currency: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ForeignExchangeQuoteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiForeignExchangeQuotes: t.procedure
    .input(Schema.toStandardSchemaV1(ForeignExchangeQuoteCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ForeignExchangeQuoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ForeignExchangeQuoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHolds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.NullOr(Schema.Literals(['active', 'resolved']))),
          target_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          target_type: Schema.optionalKey(Schema.NullOr(Schema.Literal('payment_order'))),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HoldSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHolds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Additional metadata for the hold',
            }),
          ),
          reason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The reason for the hold' }),
          ),
          status: Schema.Literal('active').annotate({ description: 'The status of the hold' }),
          target_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the target to hold',
          }),
          target_type: Schema.Literal('payment_order').annotate({
            description: 'The type of target to hold',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHoldsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(HoldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiHoldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          resolution: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The resolution of the hold' }),
          ),
          status: Schema.Literal('resolved').annotate({
            description: 'The new status of the hold',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HoldSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentifications: t.procedure
    .input(Schema.toStandardSchemaV1(StandaloneIdentificationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentificationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IdentificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          expiration_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The date when the Identification is no longer considered valid by the issuing authority.',
            }),
          ),
          id_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID number of identification document.' }),
          ),
          id_type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The type of ID number.' }),
          ),
          issuing_country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
            }),
          ),
          issuing_region: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The region in which the identifcation was issued.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdentificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          as_of_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          as_of_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(
            Schema.Literals(['completed', 'failed', 'held', 'pending', 'returned']),
          ),
          subtype: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          virtual_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IncomingPaymentDetailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetailsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(IncomingPaymentDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIncomingPaymentDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IncomingPaymentDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          currency: Schema.optionalKey(CurrencySchema),
          external_id: Schema.optionalKey(Schema.String),
          legal_entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payment_direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          payment_type: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(
            Schema.Literals([
              'active',
              'pending_activation',
              'suspended',
              'pending_closure',
              'closed',
            ]),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InternalAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(InternalAccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(InternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InternalAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          allowed_ach_debit_company_ids: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 10, {
                    expected: 'a string of at most 10 characters',
                  }),
                ),
              ),
            ).annotate({
              description:
                'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
            }),
          ),
          contra_ledger_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Contra Ledger Account associated to this account.',
            }),
          ),
          counterparty_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Counterparty associated to this account.' }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          ledger_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Ledger Account associated to this account.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The nickname for the internal account.' }),
          ),
          parent_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The parent internal account for this account.',
            }),
          ),
          party_address: Schema.optionalKey(
            Schema.NullOr(AddressRequestSchema).annotate({
              description:
                "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
            }),
          ),
          party_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['individual', 'business'])).annotate({
              description:
                'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literal('pending_closure').annotate({
              description:
                'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsIdRequestClosure: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InternalAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsInternalAccountIdAccountCapabilitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          internal_account_id: Schema.String,
          identifier: Schema.String.annotate({
            description:
              'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountCapabilitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_account_id: Schema.String.check(Schema.isUUID()),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          as_of_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          balance_report_type: Schema.optionalKey(
            Schema.Literals(['intraday', 'other', 'previous_day', 'real_time']),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BalanceReportSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          internal_account_id: Schema.String.check(Schema.isUUID()),
          as_of_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The date of the balance report in local time.' }),
          as_of_time: Schema.String.annotate({
            description: 'The time (24-hour clock) of the balance report in local time.',
          }),
          balance_report_type: Schema.Literals([
            'intraday',
            'other',
            'previous_day',
            'real_time',
          ]).annotate({
            description:
              'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
          }),
          balances: Schema.Array(BalanceCreateRequestSchema).annotate({
            description: 'An array of `Balance` objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Literal('latest')]),
          internal_account_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalanceReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          internal_account_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          due_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          due_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expected_payment_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          number: Schema.optionalKey(Schema.String),
          originating_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payment_order_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(
            Schema.Literals([
              'draft',
              'paid',
              'partially_paid',
              'payment_pending',
              'unpaid',
              'voided',
            ]),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoices: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          contact_details: Schema.optionalKey(
            Schema.Array(ContactDetailSchema).annotate({
              description: "The invoicer's contact details displayed at the top of the invoice.",
            }),
          ),
          counterparty_billing_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                country: Schema.String.annotate({
                  description: 'Country code conforms to [ISO 3166-1 alpha-2]',
                }),
                line1: Schema.String,
                line2: Schema.optionalKey(Schema.String),
                locality: Schema.String.annotate({
                  description:
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                }),
                postal_code: Schema.String.annotate({
                  description: 'The postal code of the address.',
                }),
                region: Schema.String.annotate({
                  description:
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                }),
              }),
            ).annotate({ description: "The counterparty's billing address." }),
          ),
          counterparty_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the counterparty receiving the invoice.',
            }),
          ),
          counterparty_shipping_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                country: Schema.String.annotate({
                  description: 'Country code conforms to [ISO 3166-1 alpha-2]',
                }),
                line1: Schema.String,
                line2: Schema.optionalKey(Schema.String),
                locality: Schema.String.annotate({
                  description:
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                }),
                postal_code: Schema.String.annotate({
                  description: 'The postal code of the address.',
                }),
                region: Schema.String.annotate({
                  description:
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                }),
              }),
            ).annotate({
              description:
                "The counterparty's shipping address where physical goods should be delivered.",
            }),
          ),
          currency: Schema.optionalKey(
            CurrencySchema.annotate({
              description:
                'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A free-form description of the invoice.' }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'A future date by when the invoice needs to be paid.' }),
          ),
          fallback_payment_method: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
            }),
          ),
          invoice_line_items: Schema.optionalKey(
            Schema.NullOr(Schema.Array(InvoiceLineItemCreateRequestSchema)).annotate({
              description:
                'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
            }),
          ),
          invoicer_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                country: Schema.String.annotate({
                  description: 'Country code conforms to [ISO 3166-1 alpha-2]',
                }),
                line1: Schema.String,
                line2: Schema.optionalKey(Schema.String),
                locality: Schema.String.annotate({
                  description:
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                }),
                postal_code: Schema.String.annotate({
                  description: 'The postal code of the address.',
                }),
                region: Schema.String.annotate({
                  description:
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                }),
              }),
            ).annotate({ description: "The invoice issuer's business address." }),
          ),
          invoicer_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the issuer for the invoice. Defaults to the name of the Organization.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          notification_email_addresses: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
            }),
          ),
          notifications_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
            }),
          ),
          originating_account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the internal account the invoice should be paid to.',
            }),
          ),
          payment_effective_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
            }),
          ),
          payment_method: Schema.optionalKey(
            Schema.Literals(['ui', 'manual', 'automatic']).annotate({
              description:
                "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
            }),
          ),
          payment_type: Schema.optionalKey(PaymentOrderTypeSchema),
          receiving_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The receiving account ID. Can be an `external_account`.',
            }),
          ),
          recipient_email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
            }),
          ),
          recipient_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
            }),
          ),
          remind_after_overdue_days: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
            }),
          ),
          virtual_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The ID of the virtual account the invoice should be paid to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiInvoicesIdPaymentOrdersPaymentOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, payment_order_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(Schema.isUUID()),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InvoiceLineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional free-form description of the line item.',
            }),
          ),
          direction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.String.annotate({
            description: 'The name of the line item, typically a product or SKU name.',
          }),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
            }),
          ),
          unit_amount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
          }),
          unit_amount_decimal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceLineItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          invoice_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          invoice_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceLineItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          invoice_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional free-form description of the line item.',
            }),
          ),
          direction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the line item, typically a product or SKU name.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
            }),
          ),
          unit_amount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
            }),
          ),
          unit_amount_decimal: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceLineItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          journal_report_id: Schema.String.check(Schema.isUUID()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['draft', 'published', 'ready'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalReportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJournalReportsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          metadata: Schema.optionalKey(Schema.Struct({})),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          journal_entry_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          journal_report_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          source_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          source_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSourcesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountBalanceMonitors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerAccountBalanceMonitorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountBalanceMonitors: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional, free-form description for internal use.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          balances: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                effective_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['effective_at'].includes(key)),
              ),
            ),
          ),
          currency: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          parent_ledger_account_category_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'name[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerAccountCategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountCategories: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerAccountCategoryCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerAccountCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          balances: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                as_of_date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                effective_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['as_of_date', 'effective_at'].includes(key)),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerAccountCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerAccountCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the ledger account category.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the ledger account category.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerAccountCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          sub_category_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          sub_category_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ledger_account_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ledger_account_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          settled_ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          settlement_entry_direction: Schema.optionalKey(Schema.String),
          updated_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerAccountSettlementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountSettlements: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerAccountSettlementCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerAccountSettlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerAccountSettlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the ledger account settlement.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          skip_settlement_ledger_transaction: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['posted', 'archived']).annotate({
              description:
                'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerAccountSettlementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ledger_entry_ids: Schema.NullOr(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ).annotate({
            description:
              'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          ledger_entry_ids: Schema.NullOr(
            Schema.Array(Schema.String.check(Schema.isUUID())),
          ).annotate({
            description:
              'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountStatements: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerAccountStatementCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerAccountStatementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountStatementsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerAccountStatementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          available_balance_amount: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                not_eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['eq', 'gt', 'gte', 'lt', 'lte', 'not_eq'].includes(key),
                ),
              ),
            ),
          ),
          balances: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                as_of_date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                effective_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                effective_at_lower_bound: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                effective_at_upper_bound: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'as_of_date',
                    'effective_at',
                    'effective_at_lower_bound',
                    'effective_at_upper_bound',
                  ].includes(key),
                ),
              ),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          currency: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          normal_balance: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          pending_balance_amount: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                not_eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['eq', 'gt', 'gte', 'lt', 'lte', 'not_eq'].includes(key),
                ),
              ),
            ),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          posted_balance_amount: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                not_eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['eq', 'gt', 'gte', 'lt', 'lte', 'not_eq'].includes(key),
                ),
              ),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          'name[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerAccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          balances: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                as_of_date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                as_of_lock_version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                effective_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                effective_at_lower_bound: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                effective_at_upper_bound: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'as_of_date',
                    'as_of_lock_version',
                    'effective_at',
                    'effective_at_lower_bound',
                    'effective_at_upper_bound',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the ledger account.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the ledger account.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          amount: Schema.optionalKey(
            Schema.Struct({
              eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          as_of_lock_version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          effective_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          effective_date: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
          ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_lock_version: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
          ),
          ledger_account_payout_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_settlement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_statement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          order_by: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                created_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                effective_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['created_at', 'effective_at'].includes(key)),
              ),
            ),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          show_balances: Schema.optionalKey(Schema.Boolean),
          show_deleted: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(Schema.Literals(['pending', 'posted', 'archived'])),
          'status[]': Schema.optionalKey(
            Schema.Array(Schema.Literals(['pending', 'posted', 'archived'])),
          ),
          updated_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          show_balances: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          ledger_account_statement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          version: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerTransactionVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          amount: Schema.optionalKey(
            Schema.Struct({
              eq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          effective_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          effective_date: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          external_id: Schema.optionalKey(Schema.String),
          ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_settlement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledgerable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledgerable_type: Schema.optionalKey(
            Schema.Literals([
              'expected_payment',
              'incoming_payment_detail',
              'payment_order',
              'return',
              'reversal',
            ]),
          ),
          order_by: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                created_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
                effective_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['created_at', 'effective_at'].includes(key)),
              ),
            ),
          ),
          partially_posts_ledger_transaction_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          posted_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          reverses_ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['pending', 'posted', 'archived']),
              Schema.Array(Schema.Literals(['pending', 'posted', 'archived'])),
            ]),
          ),
          updated_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerTransactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerTransactionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LedgerTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional description for internal use.',
            }),
          ),
          effective_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
            }),
          ),
          ledger_entries: Schema.optionalKey(
            Schema.Array(LedgerEntryCreateRequestSchema).annotate({
              description: 'An array of ledger entry objects.',
            }),
          ),
          ledgerable_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
            }),
          ),
          ledgerable_type: Schema.optionalKey(
            Schema.Literals([
              'expected_payment',
              'incoming_payment_detail',
              'payment_order',
              'return',
              'reversal',
            ]).annotate({
              description:
                'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['archived', 'pending', 'posted']).annotate({
              description: 'To post a ledger transaction at creation, use `posted`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdPartialPost: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
            }),
          ),
          effective_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          posted_ledger_entries: Schema.Array(LedgerEntryPartialPostCreateRequestSchema).annotate({
            description:
              'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdReversal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
            }),
          ),
          effective_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Must be unique within the ledger.' }),
          ),
          ledgerable_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
            }),
          ),
          ledgerable_type: Schema.optionalKey(
            Schema.Literals([
              'expected_payment',
              'incoming_payment_detail',
              'payment_order',
              'return',
              'reversal',
            ]).annotate({
              description:
                "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['archived', 'pending', 'posted']).annotate({
              description:
                'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          version: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
          ),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerTransactionVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          'id[]': Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LedgerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgers: t.procedure
    .input(Schema.toStandardSchemaV1(LedgerCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LedgerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(LedgerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional free-form description for internal use.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the ledger.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LedgerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          external_id: Schema.optionalKey(Schema.String),
          legal_entity_type: Schema.optionalKey(Schema.Literals(['business', 'individual'])),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          show_deleted: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'draft', 'active', 'suspended', 'denied']),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LegalEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLegalEntities: t.procedure
    .input(Schema.toStandardSchemaV1(LegalEntityCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLegalEntitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          addresses: Schema.optionalKey(
            Schema.Array(LegalEntityAddressCreateRequestSchema).annotate({
              description: 'A list of addresses for the entity.',
            }),
          ),
          bank_settings: Schema.optionalKey(Schema.NullOr(LegalEntityBankSettingSchema)),
          business_description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the business.',
            }),
          ),
          business_designation: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
            ).annotate({ description: 'Legal designation associated with the business.' }),
          ),
          business_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The business's legal business name.",
            }),
          ),
          citizenship_country: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The country of citizenship for an individual.',
            }),
          ),
          country_of_incorporation: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
              jsonSchemaExamples: ['US'],
            }),
          ),
          date_formed: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
          ),
          date_of_birth: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
          ),
          doing_business_as_names: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
              }),
            ),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
          ),
          expected_activity_volume: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Monthly expected transaction volume in USD.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          first_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "An individual's first name." }),
          ),
          identifications: Schema.optionalKey(
            Schema.Array(IdentificationCreateRequestSchema).annotate({
              description: 'A list of identifications for the legal entity.',
            }),
          ),
          industry_classifications: Schema.optionalKey(
            Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
              description: 'A list of industry classifications for the legal entity.',
            }),
          ),
          intended_use: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the intended use of the legal entity.',
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "An individual's last name." }),
          ),
          legal_structure: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'corporation',
                'llc',
                'non_profit',
                'partnership',
                'sole_proprietorship',
                'trust',
              ]),
            ).annotate({ description: "The business's legal structure." }),
          ),
          listed_exchange: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ISO 10383 market identifier code.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          middle_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "An individual's middle name." }),
          ),
          operating_jurisdictions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
              jsonSchemaExamples: [['US', 'CA']],
            }),
          ),
          phone_numbers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                phone_number: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                  }),
                ),
              }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
            ),
          ),
          politically_exposed_person: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the individual is a politically exposed person.',
            }),
          ),
          preferred_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "An individual's preferred name.",
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
          ),
          primary_social_media_sites: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of the entity's primary social media URLs.",
            }),
          ),
          regulators: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
              description: 'Array of regulatory bodies overseeing this institution.',
            }),
          ),
          risk_rating: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
              description: 'The risk rating of the legal entity. One of low, medium, high.',
            }),
          ),
          service_provider_legal_entity_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'The UUID of the parent legal entity in the service provider tree.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literal('pending').annotate({
              description:
                'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
            }),
          ),
          suffix: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
          ),
          terms_of_use: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                accepted_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                  }),
                ),
                ip_address: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                  }),
                ),
              }),
            ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
          ),
          third_party_verification: Schema.optionalKey(
            Schema.NullOr(ThirdPartyVerificationSchema).annotate({
              description: 'Deprecated. Use `third_party_verifications` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          third_party_verifications: Schema.optionalKey(
            Schema.Array(ThirdPartyVerificationSchema).annotate({
              description: 'A list of third-party verifications run by external vendors.',
            }),
          ),
          ticker_symbol: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Stock ticker symbol for publicly traded companies.',
            }),
          ),
          wealth_and_employment_details: Schema.optionalKey(
            Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
          ),
          website: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The entity's primary website URL.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLegalEntityAssociations: t.procedure
    .input(Schema.toStandardSchemaV1(LegalEntityAssociationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LegalEntityAssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLegalEntityAssociationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LegalEntityAssociationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          actionable_type: Schema.optionalKey(Schema.String),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          created_at: Schema.optionalKey(
            Schema.Struct({
              eq: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              gt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              gte: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              lt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              lte: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ),
          internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(
            Schema.Literals([
              'pending',
              'processable',
              'processing',
              'sent',
              'acknowledged',
              'failed',
              'cancelled',
            ]),
          ),
          type: Schema.optionalKey(Schema.Literals(['void', 'stop', 'issue'])),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentActionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentActions: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentActionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaymentActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentActionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ]).annotate({
            description:
              'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          client_token: Schema.optionalKey(Schema.String),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          originating_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payment_order_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          receiving_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentFlowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentFlows: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentFlowCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(PaymentFlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentFlowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          status: Schema.Literal('cancelled').annotate({
            description:
              'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentFlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          effective_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          effective_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          external_id: Schema.optionalKey(Schema.String),
          originating_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          priority: Schema.optionalKey(Schema.Literals(['high', 'normal'])),
          process_after_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          process_after_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          reference_number: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentOrderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrders: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentOrderCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersCreateAsync: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentOrderAsyncCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AsyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(PaymentOrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          accounting: Schema.optionalKey(AccountingSchema),
          accounting_category_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
              jsonSchemaDeprecated: true,
            }),
          ),
          accounting_ledger_class_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
              jsonSchemaDeprecated: true,
            }),
          ),
          amount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
            }),
          ),
          charge_bearer: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['shared', 'sender', 'receiver'])).annotate({
              description:
                'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
            }),
          ),
          counterparty_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Required when receiving_account_id is passed the ID of an external account.',
            }),
          ),
          currency: Schema.optionalKey(
            CurrencySchema.annotate({
              description: 'Defaults to the currency of the originating account.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional description for internal use.',
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals(['credit', 'debit']).annotate({
              description:
                "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
            }),
          ),
          effective_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
            }),
          ),
          end_to_end_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'RFP payments require an expires_at. This value must be past the effective_date.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          fallback_type: Schema.optionalKey(
            Schema.Literal('ach').annotate({
              description:
                'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
            }),
          ),
          foreign_exchange_contract: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
            }),
          ),
          foreign_exchange_indicator: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['fixed_to_variable', 'variable_to_fixed'])).annotate({
              description:
                'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(LineItemRequestSchema).annotate({
              description:
                'An array of line items that must sum up to the amount of the payment order.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          nsf_protected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
            }),
          ),
          originating_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: "The ID of one of your organization's internal accounts.",
            }),
          ),
          originating_party_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                country: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Country code conforms to [ISO 3166-1 alpha-2]',
                  }),
                ),
                line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
                line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
                locality: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  }),
                ),
                postal_code: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The postal code of the address.',
                  }),
                ),
                region: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
            }),
          ),
          originating_party_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
            }),
          ),
          originating_secondary_party_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ),
            ).annotate({
              description:
                "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Literals(['high', 'normal']).annotate({
              description:
                'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
            }),
          ),
          process_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
            }),
          ),
          purpose: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
            }),
          ),
          receiving_account: Schema.optionalKey(
            Schema.Struct({
              account_details: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    account_number: Schema.String,
                    account_number_type: Schema.optionalKey(
                      Schema.Literals([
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
                      ]),
                    ),
                  }),
                ),
              ),
              account_type: Schema.optionalKey(ExternalAccountTypeSchema),
              contact_details: Schema.optionalKey(Schema.Array(ContactDetailCreateRequestSchema)),
              external_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'An optional user-defined 180 character unique identifier.',
                }),
              ),
              ledger_account: Schema.optionalKey(
                LedgerAccountCreateRequestSchema.annotate({
                  description:
                    'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "A nickname for the external account. This is only for internal usage and won't affect any payments",
                }),
              ),
              party_address: Schema.optionalKey(
                AddressRequestSchema.annotate({
                  description: 'Required if receiving wire payments.',
                }),
              ),
              party_identifier: Schema.optionalKey(Schema.String),
              party_name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "If this value isn't provided, it will be inherited from the counterparty's name.",
                }),
              ),
              party_type: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
                  description: 'Either `individual` or `business`.',
                }),
              ),
              plaid_processor_token: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
                }),
              ),
              routing_details: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    payment_type: Schema.optionalKey(
                      Schema.Literals([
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
                      ]),
                    ),
                    routing_number: Schema.String,
                    routing_number_type: Schema.Literals([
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
                ),
              ),
            }).annotate({
              description:
                'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            }),
          ),
          receiving_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            }),
          ),
          reconciliation_status: Schema.optionalKey(
            Schema.Literals(['unreconciled', 'tentatively_reconciled', 'reconciled']).annotate({
              description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
            }),
          ),
          remittance_information: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
            }),
          ),
          send_remittance_advice: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
            }),
          ),
          statement_descriptor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
            }),
          ),
          subtype: Schema.optionalKey(PaymentOrderSubtypeSchema),
          type: Schema.optionalKey(PaymentOrderTypeSchema),
          ultimate_originating_party_identifier: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
            }),
          ),
          ultimate_originating_party_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
            }),
          ),
          ultimate_receiving_party_identifier: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
            }),
          ),
          ultimate_receiving_party_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_order_id: Schema.String.check(Schema.isUUID()),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReversalSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The id of the payment order being reversed.',
          }),
          ledger_transaction: Schema.optionalKey(
            LedgerTransactionCreateRequestSchema.annotate({
              description:
                'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          reason: Schema.Literals([
            'duplicate',
            'incorrect_amount',
            'incorrect_receiving_account',
            'date_earlier_than_intended',
            'date_later_than_intended',
          ]).annotate({
            description:
              'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReversalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversalsReversalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_order_id: Schema.String.check(Schema.isUUID()),
          reversal_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReversalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          reference_number: Schema.optionalKey(Schema.String),
          referenceable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          referenceable_type: Schema.optionalKey(
            Schema.Literals([
              'payment_order',
              'return',
              'reversal',
              'incoming_payment_detail',
              'transaction',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PaymentReferenceObjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferencesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(PaymentReferenceObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPing: t.procedure.output(Schema.toStandardSchemaV1(PingResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReturns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          returnable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          returnable_type: Schema.optionalKey(
            Schema.Literals(['incoming_payment_detail', 'payment_order', 'return', 'reversal']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReturnSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReturns: t.procedure
    .input(Schema.toStandardSchemaV1(ReturnCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ReturnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReturnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ReturnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsCasesIdResolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          category: Schema.optionalKey(
            Schema.Literals([
              'onboarding.proof_of_address_failure',
              'onboarding.business_registry_verification_failure',
              'onboarding.tin_check_failure',
              'onboarding.ssn_check_failure',
              'onboarding.database_failure',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSimulationsIncomingPaymentDetailsCreateAsync: t.procedure
    .input(Schema.toStandardSchemaV1(IncomingPaymentDetailCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IncomingPaymentDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsLegalEntitiesIdUpdateStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          status: Schema.Literals(['active', 'suspended', 'denied']).annotate({
            description:
              'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          id: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String.check(Schema.isUUID())),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.NullOr(Schema.Literals(['originating', 'receiving']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionLineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransactionLineItems: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionLineItemCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionLineItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(TransactionLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionLineItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          as_of_date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          as_of_date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          description: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.String),
          internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payment_type: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          posted: Schema.optionalKey(Schema.Boolean),
          vendor_id: Schema.optionalKey(Schema.String),
          virtual_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransactions: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsTransactionIdLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transaction_id: Schema.String.check(Schema.isUUID()),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.NullOr(Schema.Literals(['originating', 'receiving']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TransactionLineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiValidationsRoutingNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          routing_number: Schema.String,
          routing_number_type: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingNumberLookupRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          external_id: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VirtualAccountSettingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualAccountSettings: t.procedure
    .input(Schema.toStandardSchemaV1(VirtualAccountSettingCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualAccountSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          external_id: Schema.optionalKey(Schema.String),
          internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VirtualAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(VirtualAccountCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(VirtualAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(VirtualAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVirtualAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(VirtualAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVirtualAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: "The ledger account that you'd like to link to the virtual account.",
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          party_address: Schema.optionalKey(
            Schema.NullOr(AddressRequestSchema).annotate({
              description:
                "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VirtualAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: AccountsTypeSchema,
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountDetailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: Schema.Literal('external_accounts'),
          account_number: Schema.String.annotate({
            description: 'The account number for the bank account.',
          }),
          account_number_type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: AccountsTypeSchema,
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: Schema.Literal('external_accounts'),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: AccountsTypeSchema,
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoutingDetailSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: Schema.Literal('external_accounts'),
          payment_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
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
              ]),
            ).annotate({
              description:
                'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
            }),
          ),
          routing_number: Schema.String.annotate({
            description: 'The routing number of the bank.',
          }),
          routing_number_type: Schema.Literals([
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
          ]).annotate({
            description:
              'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: AccountsTypeSchema,
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(Schema.isUUID()),
          accounts_type: Schema.Literal('external_accounts'),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentable_id: Schema.String.check(Schema.isUUID()),
          documentable_type: Schema.Literals([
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
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          document_type: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentable_id: Schema.String.check(Schema.isUUID()),
          documentable_type: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentable_id: Schema.String.check(Schema.isUUID()),
          documentable_type: Schema.Literals([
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
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentable_id: Schema.String.check(Schema.isUUID()),
          documentable_type: Schema.Literals([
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
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemizable_id: Schema.String.check(Schema.isUUID()),
          itemizable_type: Schema.Literals(['expected_payments', 'payment_orders']),
          after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LineItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          itemizable_id: Schema.String.check(Schema.isUUID()),
          itemizable_type: Schema.Literals(['expected_payments', 'payment_orders']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          itemizable_id: Schema.String.check(Schema.isUUID()),
          itemizable_type: Schema.Literals(['expected_payments', 'payment_orders']),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LineItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
