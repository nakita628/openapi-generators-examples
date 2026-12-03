import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          client_token: v.string(),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          external_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.string(),
        }),
      ),
    )
    .output(v.array(AccountCollectionFlowSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountCollectionFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAccountCollectionFlowsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.pipe(
          v.literal('cancelled'),
          v.description(
            'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
          ),
        ),
      }),
    )
    .output(AccountCollectionFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequests: t.procedure
    .input(
      v.partial(
        v.object({
          action_type: v.picklist(['create', 'update', 'delete']),
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(v.number(), v.integer()),
          resource_type: v.picklist([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
          ]),
          status: v.picklist(['pending', 'processing', 'completed']),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(BulkRequestSchema))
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
    .input(v.object({ id: v.string() }))
    .output(BulkRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResults: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          entity_type: v.picklist([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
            'bulk_error',
          ]),
          per_page: v.pipe(v.number(), v.integer()),
          request_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          request_type: v.literal('bulk_request'),
          status: v.picklist(['pending', 'successful', 'failed']),
        }),
      ),
    )
    .output(v.array(BulkResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResultsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BulkResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCases: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist(['open', 'resolved']),
          subject_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          subject_type: v.literal('legal_entity'),
        }),
      ),
    )
    .output(v.array(CaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCasesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntities: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          connection_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          legal_entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist(['completed', 'denied', 'failed', 'processing', 'suspended']),
        }),
      ),
    )
    .output(v.array(ConnectionLegalEntitySchema))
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
    .input(v.object({ id: v.string() }))
    .output(ConnectionLegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConnectionLegalEntitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        status: v.optional(
          v.pipe(
            v.literal('processing'),
            v.description('The status of the connection legal entity.'),
          ),
        ),
      }),
    )
    .output(ConnectionLegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnections: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          entity: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          vendor_customer_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    )
    .output(v.array(ConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterparties: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          email: v.pipe(v.string(), v.email()),
          external_id: v.string(),
          legal_entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(CounterpartySchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CounterpartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCounterpartiesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCounterpartiesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.description('A new email for the counterparty.')),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        legal_entity_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The id of the legal entity.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('A new name for the counterparty. Will only update if passed.'),
          ),
        ),
        send_remittance_advice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
            ),
          ),
        ),
        taxpayer_identifier: v.optional(
          v.pipe(v.string(), v.description('Either a valid SSN or EIN.')),
        ),
      }),
    )
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterpartiesIdCollectAccount: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        custom_redirect: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
            ),
          ),
        ),
        direction: v.pipe(
          v.picklist(['credit', 'debit']),
          v.description(
            'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description(
              'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
            ),
          ),
        ),
        send_email: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
            ),
          ),
        ),
      }),
    )
    .output(CounterpartyCollectAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          documentable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          documentable_type: v.picklist([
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
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure.output(DocumentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsIdDownload: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddableFlows: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.string(),
          template: v.picklist(['legal_entity_onboarding', 'account_collection', 'payment']),
        }),
      ),
    )
    .output(v.array(EmbeddableFlowSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EmbeddableFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmbeddableFlowsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.pipe(
          v.literal('cancelled'),
          v.description(
            'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
          ),
        ),
      }),
    )
    .output(EmbeddableFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          event_name: v.string(),
          event_time_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          event_time_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          resource: v.string(),
        }),
      ),
    )
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPayments: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          direction: v.picklist(['credit', 'debit']),
          external_id: v.string(),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
          type: v.picklist([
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
          updated_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(ExpectedPaymentSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExpectedPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExpectedPaymentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiExpectedPaymentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount_lower_bound: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            ),
          ),
        ),
        amount_reconciled: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            ),
          ),
        ),
        amount_reconciled_direction: v.optional(
          v.pipe(
            v.nullable(v.picklist(['credit', 'debit'])),
            v.description(
              'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
            ),
          ),
        ),
        amount_unreconciled: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            ),
          ),
        ),
        amount_unreconciled_direction: v.optional(
          v.pipe(
            v.nullable(v.picklist(['credit', 'debit'])),
            v.description(
              'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
            ),
          ),
        ),
        amount_upper_bound: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
            ),
          ),
        ),
        counterparty_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The ID of the counterparty you expect for this payment.'),
          ),
        ),
        currency: v.optional(
          v.nullable(
            v.pipe(
              CurrencySchema,
              v.description(
                'Must conform to ISO 4217. Defaults to the currency of the internal account.',
              ),
            ),
          ),
        ),
        date_lower_bound: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The earliest date the payment may come in. Format: yyyy-mm-dd'),
          ),
        ),
        date_upper_bound: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The latest date the payment may come in. Format: yyyy-mm-dd'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional description for internal use.'),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.nullable(v.picklist(['credit', 'debit'])),
            v.description(
              'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        internal_account_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The ID of the Internal Account for the expected payment.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        reconciliation_filters: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description('The reconciliation filters you have for this payment.'),
          ),
        ),
        reconciliation_groups: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description('The reconciliation groups you have for this payment.'),
          ),
        ),
        reconciliation_rule_variables: v.optional(
          v.pipe(
            v.array(ReconciliationRuleVariableSchema),
            v.description('An array of reconciliation rule variables for this payment.'),
          ),
        ),
        remittance_information: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
            ),
          ),
        ),
        statement_descriptor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.literal('reconciled')),
            v.description(
              "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
            ),
          ),
        ),
        type: v.optional(ExpectedPaymentTypeSchema),
      }),
    )
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          external_id: v.string(),
          party_name: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(ExternalAccountSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiExternalAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account_type: v.optional(ExternalAccountTypeSchema),
        counterparty_id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
            ),
          ),
        ),
        party_address: v.optional(v.nullable(AddressRequestSchema)),
        party_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If this value isn't provided, it will be inherited from the counterparty's name.",
            ),
          ),
        ),
        party_type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['business', 'individual'])),
            v.description('Either `individual` or `business`.'),
          ),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdCompleteVerification: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amounts: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(2)),
            v.metadata({ examples: [[2, 4]] }),
          ),
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdVerify: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        currency: v.optional(
          v.pipe(
            CurrencySchema,
            v.description('Defaults to the currency of the originating account.'),
          ),
        ),
        fallback_type: v.optional(
          v.pipe(
            v.literal('ach'),
            v.description(
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
            ),
          ),
        ),
        originating_account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
          ),
        ),
        payment_type: v.pipe(
          v.picklist([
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
          v.description('Can be `ach`, `eft`, or `rtp`.'),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['high', 'normal']),
            v.description(
              'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
            ),
          ),
        ),
      }),
    )
    .output(v.union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotes: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          base_currency: v.string(),
          effective_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          effective_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expires_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          target_currency: v.string(),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(ForeignExchangeQuoteSchema))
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
    .input(v.object({ id: v.string() }))
    .output(ForeignExchangeQuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHolds: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.nullable(v.picklist(['active', 'resolved'])),
          target_id: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          target_type: v.nullable(v.literal('payment_order')),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(HoldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHolds: t.procedure
    .input(
      v.object({
        metadata: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Additional metadata for the hold'),
          ),
        ),
        reason: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The reason for the hold')),
        ),
        status: v.pipe(v.literal('active'), v.description('The status of the hold')),
        target_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the target to hold'),
        ),
        target_type: v.pipe(
          v.literal('payment_order'),
          v.description('The type of target to hold'),
        ),
      }),
    )
    .output(HoldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHoldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(HoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiHoldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resolution: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The resolution of the hold')),
        ),
        status: v.pipe(v.literal('resolved'), v.description('The new status of the hold')),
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
    .input(v.object({ id: v.string() }))
    .output(IdentificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentificationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        expiration_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The date when the Identification is no longer considered valid by the issuing authority.',
            ),
          ),
        ),
        id_number: v.optional(
          v.pipe(v.string(), v.description('The ID number of identification document.')),
        ),
        id_type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('The type of ID number.'),
          ),
        ),
        issuing_country: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
            ),
          ),
        ),
        issuing_region: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The region in which the identifcation was issued.'),
          ),
        ),
      }),
    )
    .output(IdentificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetails: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          as_of_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          as_of_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          direction: v.picklist(['credit', 'debit']),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist(['completed', 'failed', 'held', 'pending', 'returned']),
          subtype: v.string(),
          type: v.picklist([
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
          virtual_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(IncomingPaymentDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetailsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(IncomingPaymentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIncomingPaymentDetailsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            ),
          ),
        ),
      }),
    )
    .output(IncomingPaymentDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          currency: CurrencySchema,
          external_id: v.string(),
          legal_entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_direction: v.picklist(['credit', 'debit']),
          payment_type: v.picklist([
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
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist([
            'active',
            'pending_activation',
            'suspended',
            'pending_closure',
            'closed',
          ]),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(InternalAccountSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        allowed_ach_debit_company_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)))),
            v.description(
              'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
            ),
          ),
        ),
        contra_ledger_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The Contra Ledger Account associated to this account.'),
          ),
        ),
        counterparty_id: v.optional(
          v.pipe(v.string(), v.description('The Counterparty associated to this account.')),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        ledger_account_id: v.optional(
          v.pipe(v.string(), v.description('The Ledger Account associated to this account.')),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The nickname for the internal account.')),
        ),
        parent_account_id: v.optional(
          v.pipe(v.string(), v.description('The parent internal account for this account.')),
        ),
        party_address: v.optional(
          v.pipe(
            v.nullable(AddressRequestSchema),
            v.description(
              "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
            ),
          ),
        ),
        party_type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['individual', 'business'])),
            v.description(
              'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.literal('pending_closure'),
            v.description(
              'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
            ),
          ),
        ),
      }),
    )
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsIdRequestClosure: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsInternalAccountIdAccountCapabilitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        internal_account_id: v.string(),
        identifier: v.pipe(
          v.string(),
          v.description(
            'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
          ),
        ),
      }),
    )
    .output(AccountCapabilitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      v.object({
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        as_of_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        balance_report_type: v.optional(
          v.picklist(['intraday', 'other', 'previous_day', 'real_time']),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(BalanceReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      v.object({
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        as_of_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The date of the balance report in local time.'),
        ),
        as_of_time: v.pipe(
          v.string(),
          v.description('The time (24-hour clock) of the balance report in local time.'),
        ),
        balance_report_type: v.pipe(
          v.picklist(['intraday', 'other', 'previous_day', 'real_time']),
          v.description(
            'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
          ),
        ),
        balances: v.pipe(
          v.array(BalanceCreateRequestSchema),
          v.description('An array of `Balance` objects.'),
        ),
      }),
    )
    .output(BalanceReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(
      v.object({
        id: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.literal('latest'),
        ]),
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BalanceReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoices: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          due_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          due_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expected_payment_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          number: v.string(),
          originating_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_order_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist([
            'draft',
            'paid',
            'partially_paid',
            'payment_pending',
            'unpaid',
            'voided',
          ]),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(InvoiceSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        contact_details: v.optional(
          v.pipe(
            v.array(ContactDetailSchema),
            v.description("The invoicer's contact details displayed at the top of the invoice."),
          ),
        ),
        counterparty_billing_address: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                country: v.pipe(
                  v.string(),
                  v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                ),
                line1: v.string(),
                line2: v.optional(v.string()),
                locality: v.pipe(
                  v.string(),
                  v.description(
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  ),
                ),
                postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
                region: v.pipe(
                  v.string(),
                  v.description(
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  ),
                ),
              }),
            ),
            v.description("The counterparty's billing address."),
          ),
        ),
        counterparty_id: v.optional(
          v.pipe(v.string(), v.description('The ID of the counterparty receiving the invoice.')),
        ),
        counterparty_shipping_address: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                country: v.pipe(
                  v.string(),
                  v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                ),
                line1: v.string(),
                line2: v.optional(v.string()),
                locality: v.pipe(
                  v.string(),
                  v.description(
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  ),
                ),
                postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
                region: v.pipe(
                  v.string(),
                  v.description(
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  ),
                ),
              }),
            ),
            v.description(
              "The counterparty's shipping address where physical goods should be delivered.",
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            CurrencySchema,
            v.description(
              'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A free-form description of the invoice.')),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('A future date by when the invoice needs to be paid.'),
          ),
        ),
        fallback_payment_method: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
            ),
          ),
        ),
        invoice_line_items: v.optional(
          v.pipe(
            v.nullable(v.array(InvoiceLineItemCreateRequestSchema)),
            v.description(
              'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
            ),
          ),
        ),
        invoicer_address: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                country: v.pipe(
                  v.string(),
                  v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                ),
                line1: v.string(),
                line2: v.optional(v.string()),
                locality: v.pipe(
                  v.string(),
                  v.description(
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  ),
                ),
                postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
                region: v.pipe(
                  v.string(),
                  v.description(
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  ),
                ),
              }),
            ),
            v.description("The invoice issuer's business address."),
          ),
        ),
        invoicer_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name of the issuer for the invoice. Defaults to the name of the Organization.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        notification_email_addresses: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
            ),
          ),
        ),
        notifications_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
            ),
          ),
        ),
        originating_account_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the internal account the invoice should be paid to.'),
          ),
        ),
        payment_effective_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
            ),
          ),
        ),
        payment_method: v.optional(
          v.pipe(
            v.picklist(['ui', 'manual', 'automatic']),
            v.description(
              "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
            ),
          ),
        ),
        payment_type: v.optional(PaymentOrderTypeSchema),
        receiving_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The receiving account ID. Can be an `external_account`.'),
          ),
        ),
        recipient_email: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
            ),
          ),
        ),
        recipient_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
            ),
          ),
        ),
        remind_after_overdue_days: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
            ),
          ),
        ),
        virtual_account_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The ID of the virtual account the invoice should be paid to.'),
          ),
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiInvoicesIdPaymentOrdersPaymentOrderId: t.procedure
    .input(v.object({ id: v.string(), payment_order_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(InvoiceLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('An optional free-form description of the line item.')),
        ),
        direction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the line item, typically a product or SKU name.'),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
            ),
          ),
        ),
        unit_amount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
          ),
        ),
        unit_amount_decimal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
            ),
          ),
        ),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InvoiceLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('An optional free-form description of the line item.')),
        ),
        direction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the line item, typically a product or SKU name.'),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
            ),
          ),
        ),
        unit_amount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
            ),
          ),
        ),
        unit_amount_decimal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
            ),
          ),
        ),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntries: t.procedure
    .input(
      v.object({
        journal_report_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalReports: t.procedure
    .input(v.partial(v.object({ status: v.picklist(['draft', 'published', 'ready']) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalReportsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiJournalReportsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        metadata: v.optional(v.object({})),
        status: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSources: t.procedure
    .input(
      v.partial(
        v.object({
          journal_entry_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          journal_report_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer()),
          source_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          source_type: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSourcesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountBalanceMonitors: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          'id[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerAccountBalanceMonitorSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerAccountBalanceMonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('An optional, free-form description for internal use.')),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
      }),
    )
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategories: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          balances: v.partial(
            v.strictObject({
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          currency: v.string(),
          external_id: v.string(),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          parent_ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          'id[]': v.array(v.string()),
          'name[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerAccountCategorySchema))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        balances: v.optional(
          v.partial(
            v.strictObject({
              as_of_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the ledger account category.'),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the ledger account category.')),
        ),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sub_category_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sub_category_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ledger_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ledger_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlements: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          settled_ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          settlement_entry_direction: v.string(),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerAccountSettlementSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerAccountSettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The description of the ledger account settlement.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        skip_settlement_ledger_transaction: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['posted', 'archived']),
            v.description(
              'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
            ),
          ),
        ),
      }),
    )
    .output(LedgerAccountSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      v.object({
        id: v.string(),
        ledger_entry_ids: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description(
            'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      v.object({
        id: v.string(),
        ledger_entry_ids: v.pipe(
          v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          v.description(
            'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerAccountStatementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          available_balance_amount: v.partial(
            v.strictObject({
              eq: v.pipe(v.number(), v.integer()),
              gt: v.pipe(v.number(), v.integer()),
              gte: v.pipe(v.number(), v.integer()),
              lt: v.pipe(v.number(), v.integer()),
              lte: v.pipe(v.number(), v.integer()),
              not_eq: v.pipe(v.number(), v.integer()),
            }),
          ),
          balances: v.partial(
            v.strictObject({
              as_of_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_lower_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_upper_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          currency: v.string(),
          external_id: v.string(),
          ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          normal_balance: v.picklist(['credit', 'debit']),
          pending_balance_amount: v.partial(
            v.strictObject({
              eq: v.pipe(v.number(), v.integer()),
              gt: v.pipe(v.number(), v.integer()),
              gte: v.pipe(v.number(), v.integer()),
              lt: v.pipe(v.number(), v.integer()),
              lte: v.pipe(v.number(), v.integer()),
              not_eq: v.pipe(v.number(), v.integer()),
            }),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          posted_balance_amount: v.partial(
            v.strictObject({
              eq: v.pipe(v.number(), v.integer()),
              gt: v.pipe(v.number(), v.integer()),
              gte: v.pipe(v.number(), v.integer()),
              lt: v.pipe(v.number(), v.integer()),
              lte: v.pipe(v.number(), v.integer()),
              not_eq: v.pipe(v.number(), v.integer()),
            }),
          ),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.array(v.string()),
          'name[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerAccountSchema))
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
      v.object({
        id: v.string(),
        balances: v.optional(
          v.partial(
            v.strictObject({
              as_of_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              as_of_lock_version: v.pipe(v.number(), v.integer()),
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_lower_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_upper_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(LedgerAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The description of the ledger account.')),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the ledger account.'))),
      }),
    )
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntries: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          amount: v.partial(
            v.object({
              eq: v.pipe(v.number(), v.integer()),
              gt: v.pipe(v.number(), v.integer()),
              gte: v.pipe(v.number(), v.integer()),
              lt: v.pipe(v.number(), v.integer()),
              lte: v.pipe(v.number(), v.integer()),
            }),
          ),
          as_of_lock_version: v.pipe(v.number(), v.integer()),
          direction: v.picklist(['credit', 'debit']),
          effective_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          effective_date: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_lock_version: v.record(v.string(), v.pipe(v.number(), v.integer())),
          ledger_account_payout_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_settlement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_statement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          order_by: v.partial(
            v.strictObject({
              created_at: v.picklist(['asc', 'desc']),
              effective_at: v.picklist(['asc', 'desc']),
            }),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          show_balances: v.boolean(),
          show_deleted: v.boolean(),
          status: v.picklist(['pending', 'posted', 'archived']),
          'status[]': v.array(v.picklist(['pending', 'posted', 'archived'])),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        show_balances: v.optional(v.boolean()),
      }),
    )
    .output(LedgerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerEntriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
      }),
    )
    .output(LedgerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionVersions: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ledger_account_statement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          version: v.record(v.string(), v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(v.array(LedgerTransactionVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          amount: v.partial(
            v.object({
              eq: v.pipe(v.number(), v.integer()),
              gt: v.pipe(v.number(), v.integer()),
              gte: v.pipe(v.number(), v.integer()),
              lt: v.pipe(v.number(), v.integer()),
              lte: v.pipe(v.number(), v.integer()),
            }),
          ),
          effective_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          effective_date: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          external_id: v.string(),
          ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_settlement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledgerable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledgerable_type: v.picklist([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ]),
          order_by: v.partial(
            v.strictObject({
              created_at: v.picklist(['asc', 'desc']),
              effective_at: v.picklist(['asc', 'desc']),
            }),
          ),
          partially_posts_ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          posted_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          reverses_ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          status: v.union([
            v.picklist(['pending', 'posted', 'archived']),
            v.array(v.picklist(['pending', 'posted', 'archived'])),
          ]),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerTransactionSchema))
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
    .input(v.object({ id: v.string() }))
    .output(LedgerTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional description for internal use.'),
          ),
        ),
        effective_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
            ),
          ),
        ),
        ledger_entries: v.optional(
          v.pipe(
            v.array(LedgerEntryCreateRequestSchema),
            v.description('An array of ledger entry objects.'),
          ),
        ),
        ledgerable_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
            ),
          ),
        ),
        ledgerable_type: v.optional(
          v.pipe(
            v.picklist([
              'expected_payment',
              'incoming_payment_detail',
              'payment_order',
              'return',
              'reversal',
            ]),
            v.description(
              'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['archived', 'pending', 'posted']),
            v.description('To post a ledger transaction at creation, use `posted`.'),
          ),
        ),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdPartialPost: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
            ),
          ),
        ),
        effective_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        posted_ledger_entries: v.pipe(
          v.array(LedgerEntryPartialPostCreateRequestSchema),
          v.description(
            'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
          ),
        ),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdReversal: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
            ),
          ),
        ),
        effective_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(v.string(), v.description('Must be unique within the ledger.')),
        ),
        ledgerable_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
            ),
          ),
        ),
        ledgerable_type: v.optional(
          v.pipe(
            v.picklist([
              'expected_payment',
              'incoming_payment_detail',
              'payment_order',
              'return',
              'reversal',
            ]),
            v.description(
              "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['archived', 'pending', 'posted']),
            v.description(
              'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
            ),
          ),
        ),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsIdVersions: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        created_at: v.optional(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        version: v.optional(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        'id[]': v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(LedgerTransactionVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgers: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(v.number(), v.integer()),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.array(v.string()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LedgerSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional free-form description for internal use.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the ledger.'))),
      }),
    )
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntities: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          external_id: v.string(),
          legal_entity_type: v.picklist(['business', 'individual']),
          per_page: v.pipe(v.number(), v.integer()),
          show_deleted: v.string(),
          status: v.picklist(['pending', 'draft', 'active', 'suspended', 'denied']),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(LegalEntitySchema))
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
    .input(v.object({ id: v.string() }))
    .output(LegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLegalEntitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        addresses: v.optional(
          v.pipe(
            v.array(LegalEntityAddressCreateRequestSchema),
            v.description('A list of addresses for the entity.'),
          ),
        ),
        bank_settings: v.optional(v.nullable(LegalEntityBankSettingSchema)),
        business_description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('A description of the business.')),
        ),
        business_designation: v.optional(
          v.pipe(
            v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
            v.description('Legal designation associated with the business.'),
          ),
        ),
        business_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description("The business's legal business name.")),
        ),
        citizenship_country: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The country of citizenship for an individual.'),
          ),
        ),
        country_of_incorporation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
            ),
            v.metadata({ examples: ['US'] }),
          ),
        ),
        date_formed: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("A business's formation date (YYYY-MM-DD)."),
          ),
        ),
        date_of_birth: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("An individual's date of birth (YYYY-MM-DD)."),
          ),
        ),
        doing_business_as_names: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
              ),
            ),
          ),
        ),
        email: v.optional(
          v.pipe(v.nullable(v.string()), v.description("The entity's primary email.")),
        ),
        expected_activity_volume: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Monthly expected transaction volume in USD.'),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        first_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
        ),
        identifications: v.optional(
          v.pipe(
            v.array(IdentificationCreateRequestSchema),
            v.description('A list of identifications for the legal entity.'),
          ),
        ),
        industry_classifications: v.optional(
          v.pipe(
            v.array(LegalEntityIndustryClassificationSchema),
            v.description('A list of industry classifications for the legal entity.'),
          ),
        ),
        intended_use: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A description of the intended use of the legal entity.'),
          ),
        ),
        last_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
        ),
        legal_structure: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'corporation',
                'llc',
                'non_profit',
                'partnership',
                'sole_proprietorship',
                'trust',
              ]),
            ),
            v.description("The business's legal structure."),
          ),
        ),
        listed_exchange: v.optional(
          v.pipe(v.nullable(v.string()), v.description('ISO 10383 market identifier code.')),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        middle_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description("An individual's middle name.")),
        ),
        operating_jurisdictions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
            ),
            v.metadata({ examples: [['US', 'CA']] }),
          ),
        ),
        phone_numbers: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  phone_number: v.pipe(
                    v.string(),
                    v.description(
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                    ),
                  ),
                }),
              ),
              v.description('A list of phone numbers in E.164 format.'),
            ),
          ),
        ),
        politically_exposed_person: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the individual is a politically exposed person.'),
          ),
        ),
        preferred_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description("An individual's preferred name.")),
        ),
        prefix: v.optional(
          v.pipe(v.nullable(v.string()), v.description("An individual's prefix.")),
        ),
        primary_social_media_sites: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("A list of the entity's primary social media URLs."),
          ),
        ),
        regulators: v.optional(
          v.pipe(
            v.nullable(v.array(LegalEntityRegulatorSchema)),
            v.description('Array of regulatory bodies overseeing this institution.'),
          ),
        ),
        risk_rating: v.optional(
          v.pipe(
            v.nullable(v.picklist(['low', 'medium', 'high'])),
            v.description('The risk rating of the legal entity. One of low, medium, high.'),
          ),
        ),
        service_provider_legal_entity_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The UUID of the parent legal entity in the service provider tree.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.literal('pending'),
            v.description(
              'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
            ),
          ),
        ),
        suffix: v.optional(
          v.pipe(v.nullable(v.string()), v.description("An individual's suffix.")),
        ),
        terms_of_use: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  accepted_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                    ),
                  ),
                  ip_address: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Acceptance of terms of use by the legal entity.'),
          ),
        ),
        third_party_verification: v.optional(
          v.pipe(
            v.nullable(ThirdPartyVerificationSchema),
            v.description('Deprecated. Use `third_party_verifications` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        third_party_verifications: v.optional(
          v.pipe(
            v.array(ThirdPartyVerificationSchema),
            v.description('A list of third-party verifications run by external vendors.'),
          ),
        ),
        ticker_symbol: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Stock ticker symbol for publicly traded companies.'),
          ),
        ),
        wealth_and_employment_details: v.optional(
          v.nullable(LegalEntityWealthEmploymentDetailSchema),
        ),
        website: v.optional(
          v.pipe(v.nullable(v.string()), v.description("The entity's primary website URL.")),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(LegalEntityAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActions: t.procedure
    .input(
      v.partial(
        v.object({
          actionable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          actionable_type: v.string(),
          after_cursor: v.nullable(v.string()),
          created_at: v.partial(
            v.object({
              eq: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          status: v.picklist([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ]),
          type: v.picklist(['void', 'stop', 'issue']),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(PaymentActionSchema))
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
    .input(v.object({ id: v.string() }))
    .output(PaymentActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentActionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        status: v.pipe(
          v.picklist([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ]),
          v.description(
            'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
          ),
        ),
      }),
    )
    .output(PaymentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlows: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          client_token: v.string(),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          originating_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_order_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          receiving_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          status: v.string(),
        }),
      ),
    )
    .output(v.array(PaymentFlowSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaymentFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentFlowsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.pipe(
          v.literal('cancelled'),
          v.description(
            'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
          ),
        ),
      }),
    )
    .output(PaymentFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrders: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          direction: v.picklist(['credit', 'debit']),
          effective_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          effective_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          external_id: v.string(),
          originating_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          priority: v.picklist(['high', 'normal']),
          process_after_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          process_after_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          reference_number: v.string(),
          status: v.picklist([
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
          transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          type: v.picklist([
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
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(PaymentOrderSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaymentOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounting: v.optional(AccountingSchema),
        accounting_category_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        accounting_ledger_class_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
            ),
          ),
        ),
        charge_bearer: v.optional(
          v.pipe(
            v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
            v.description(
              'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
            ),
          ),
        ),
        counterparty_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'Required when receiving_account_id is passed the ID of an external account.',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            CurrencySchema,
            v.description('Defaults to the currency of the originating account.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional description for internal use.'),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['credit', 'debit']),
            v.description(
              "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
            ),
          ),
        ),
        effective_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
            ),
          ),
        ),
        end_to_end_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
            ),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'RFP payments require an expires_at. This value must be past the effective_date.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        fallback_type: v.optional(
          v.pipe(
            v.literal('ach'),
            v.description(
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
            ),
          ),
        ),
        foreign_exchange_contract: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
            ),
          ),
        ),
        foreign_exchange_indicator: v.optional(
          v.pipe(
            v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
            v.description(
              'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
            ),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.array(LineItemRequestSchema),
            v.description(
              'An array of line items that must sum up to the amount of the payment order.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        nsf_protected: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
            ),
          ),
        ),
        originating_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description("The ID of one of your organization's internal accounts."),
          ),
        ),
        originating_party_address: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  country: v.pipe(
                    v.nullable(v.string()),
                    v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                  ),
                  line1: v.nullable(v.string()),
                  line2: v.nullable(v.string()),
                  locality: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                    ),
                  ),
                  postal_code: v.pipe(
                    v.nullable(v.string()),
                    v.description('The postal code of the address.'),
                  ),
                  region: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
            ),
          ),
        ),
        originating_party_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
            ),
          ),
        ),
        originating_secondary_party_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
            v.description(
              "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['high', 'normal']),
            v.description(
              'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
            ),
          ),
        ),
        process_after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
            ),
          ),
        ),
        purpose: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
            ),
          ),
        ),
        receiving_account: v.optional(
          v.pipe(
            v.partial(
              v.object({
                account_details: v.array(
                  v.object({
                    account_number: v.string(),
                    account_number_type: v.optional(
                      v.picklist([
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
                account_type: ExternalAccountTypeSchema,
                contact_details: v.array(ContactDetailCreateRequestSchema),
                external_id: v.pipe(
                  v.nullable(v.string()),
                  v.description('An optional user-defined 180 character unique identifier.'),
                ),
                ledger_account: v.pipe(
                  LedgerAccountCreateRequestSchema,
                  v.description(
                    'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
                  ),
                ),
                metadata: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  ),
                  v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "A nickname for the external account. This is only for internal usage and won't affect any payments",
                  ),
                ),
                party_address: v.pipe(
                  AddressRequestSchema,
                  v.description('Required if receiving wire payments.'),
                ),
                party_identifier: v.string(),
                party_name: v.pipe(
                  v.string(),
                  v.description(
                    "If this value isn't provided, it will be inherited from the counterparty's name.",
                  ),
                ),
                party_type: v.pipe(
                  v.nullable(v.picklist(['business', 'individual'])),
                  v.description('Either `individual` or `business`.'),
                ),
                plaid_processor_token: v.pipe(
                  v.string(),
                  v.description(
                    "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
                  ),
                ),
                routing_details: v.array(
                  v.object({
                    payment_type: v.optional(
                      v.picklist([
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
                    routing_number: v.string(),
                    routing_number_type: v.picklist([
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
              }),
            ),
            v.description(
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            ),
          ),
        ),
        receiving_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            ),
          ),
        ),
        reconciliation_status: v.optional(
          v.pipe(
            v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
            v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
          ),
        ),
        remittance_information: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
            ),
          ),
        ),
        send_remittance_advice: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
            ),
          ),
        ),
        statement_descriptor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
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
            v.description(
              'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
            ),
          ),
        ),
        subtype: v.optional(PaymentOrderSubtypeSchema),
        type: v.optional(PaymentOrderTypeSchema),
        ultimate_originating_party_identifier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
            ),
          ),
        ),
        ultimate_originating_party_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
            ),
          ),
        ),
        ultimate_receiving_party_identifier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
            ),
          ),
        ),
        ultimate_receiving_party_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
            ),
          ),
        ),
      }),
    )
    .output(PaymentOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      v.object({
        payment_order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ReversalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      v.object({
        payment_order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The id of the payment order being reversed.'),
        ),
        ledger_transaction: v.optional(
          v.pipe(
            LedgerTransactionCreateRequestSchema,
            v.description(
              'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        reason: v.pipe(
          v.picklist([
            'duplicate',
            'incorrect_amount',
            'incorrect_receiving_account',
            'date_earlier_than_intended',
            'date_later_than_intended',
          ]),
          v.description(
            'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
          ),
        ),
      }),
    )
    .output(ReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversalsReversalId: t.procedure
    .input(
      v.object({
        payment_order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        reversal_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferences: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(v.number(), v.integer()),
          reference_number: v.string(),
          referenceable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          referenceable_type: v.picklist([
            'payment_order',
            'return',
            'reversal',
            'incoming_payment_detail',
            'transaction',
          ]),
        }),
      ),
    )
    .output(v.array(PaymentReferenceObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferencesId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaymentReferenceObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPing: t.procedure.output(PingResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReturns: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          returnable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          returnable_type: v.picklist([
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ]),
        }),
      ),
    )
    .output(v.array(ReturnSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsCasesIdResolve: t.procedure
    .input(
      v.object({
        id: v.string(),
        category: v.optional(
          v.picklist([
            'onboarding.proof_of_address_failure',
            'onboarding.business_registry_verification_failure',
            'onboarding.tin_check_failure',
            'onboarding.ssn_check_failure',
            'onboarding.database_failure',
          ]),
        ),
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
      v.object({
        id: v.string(),
        status: v.pipe(
          v.picklist(['active', 'suspended', 'denied']),
          v.description(
            'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
          ),
        ),
      }),
    )
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItems: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          id: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          type: v.nullable(v.picklist(['originating', 'receiving'])),
        }),
      ),
    )
    .output(v.array(TransactionLineItemSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TransactionLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          as_of_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          as_of_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          description: v.string(),
          direction: v.string(),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_type: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          posted: v.boolean(),
          vendor_id: v.string(),
          virtual_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(TransactionSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
            ),
          ),
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsTransactionIdLineItems: t.procedure
    .input(
      v.object({
        transaction_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        type: v.optional(v.nullable(v.picklist(['originating', 'receiving']))),
      }),
    )
    .output(v.array(TransactionLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiValidationsRoutingNumbers: t.procedure
    .input(
      v.object({
        routing_number: v.string(),
        routing_number_type: v.picklist([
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          external_id: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(VirtualAccountSettingSchema))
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          external_id: v.string(),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(v.number(), v.integer()),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
    )
    .output(v.array(VirtualAccountSchema))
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(VirtualAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVirtualAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVirtualAccountsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description("The ledger account that you'd like to link to the virtual account."),
          ),
        ),
        metadata: v.optional(v.record(v.string(), v.string())),
        name: v.optional(v.nullable(v.string())),
        party_address: v.optional(
          v.pipe(
            v.nullable(AddressRequestSchema),
            v.description(
              "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
            ),
          ),
        ),
      }),
    )
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(AccountDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
        account_number: v.pipe(
          v.string(),
          v.description('The account number for the bank account.'),
        ),
        account_number_type: v.optional(
          v.pipe(
            v.picklist([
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
            v.description(
              'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
            ),
          ),
        ),
      }),
    )
    .output(AccountDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(RoutingDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
        payment_type: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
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
            v.description(
              'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
            ),
          ),
        ),
        routing_number: v.pipe(v.string(), v.description('The routing number of the bank.')),
        routing_number_type: v.pipe(
          v.picklist([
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
          v.description(
            'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
          ),
        ),
      }),
    )
    .output(RoutingDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RoutingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
        after_cursor: v.optional(v.nullable(v.string())),
        document_type: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsIdDownload: t.procedure
    .input(
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItems: t.procedure
    .input(
      v.object({
        itemizable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(LineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
      }),
    )
    .output(LineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
