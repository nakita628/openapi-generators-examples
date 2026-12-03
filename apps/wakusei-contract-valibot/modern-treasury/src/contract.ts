import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiAccountCollectionFlows: oc
    .route({
      method: 'GET',
      path: '/api/account_collection_flows',
      tags: ['AccountCollectionFlow'],
      summary: 'list account_collection_flows',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        client_token: v.optional(v.string()),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        external_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.string()),
      }),
    )
    .output(v.array(AccountCollectionFlowSchema)),
  postApiAccountCollectionFlows: oc
    .route({
      method: 'POST',
      path: '/api/account_collection_flows',
      tags: ['AccountCollectionFlow'],
      summary: 'create account_collection_flow',
      deprecated: true,
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(AccountCollectionFlowCreateRequestSchema)
    .output(AccountCollectionFlowSchema),
  getApiAccountCollectionFlowsId: oc
    .route({
      method: 'GET',
      path: '/api/account_collection_flows/{id}',
      tags: ['AccountCollectionFlow'],
      summary: 'get account_collection_flow',
      successDescription: 'successful',
    })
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
    .output(AccountCollectionFlowSchema),
  patchApiAccountCollectionFlowsId: oc
    .route({
      method: 'PATCH',
      path: '/api/account_collection_flows/{id}',
      tags: ['AccountCollectionFlow'],
      summary: 'update account_collection_flow',
      successDescription: 'successful',
    })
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
    .output(AccountCollectionFlowSchema),
  getApiBulkRequests: oc
    .route({
      method: 'GET',
      path: '/api/bulk_requests',
      tags: ['BulkRequest'],
      summary: 'list bulk_requests',
      successDescription: 'successful',
    })
    .input(
      v.object({
        action_type: v.optional(v.picklist(['create', 'update', 'delete'])),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resource_type: v.optional(
          v.picklist([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
          ]),
        ),
        status: v.optional(v.picklist(['pending', 'processing', 'completed'])),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(BulkRequestSchema)),
  postApiBulkRequests: oc
    .route({
      method: 'POST',
      path: '/api/bulk_requests',
      tags: ['BulkRequest'],
      summary: 'create bulk_request',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(BulkRequestCreateRequestSchema)
    .output(BulkRequestSchema),
  getApiBulkRequestsId: oc
    .route({
      method: 'GET',
      path: '/api/bulk_requests/{id}',
      tags: ['BulkRequest'],
      summary: 'get bulk_request',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(BulkRequestSchema),
  getApiBulkResults: oc
    .route({
      method: 'GET',
      path: '/api/bulk_results',
      tags: ['BulkResult'],
      summary: 'list bulk_results',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        entity_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        entity_type: v.optional(
          v.picklist([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
            'bulk_error',
          ]),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        request_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        request_type: v.optional(v.literal('bulk_request')),
        status: v.optional(v.picklist(['pending', 'successful', 'failed'])),
      }),
    )
    .output(v.array(BulkResultSchema)),
  getApiBulkResultsId: oc
    .route({
      method: 'GET',
      path: '/api/bulk_results/{id}',
      tags: ['BulkResult'],
      summary: 'get bulk_result',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(BulkResultSchema),
  getApiCases: oc
    .route({
      method: 'GET',
      path: '/api/cases',
      tags: ['Case'],
      summary: 'list cases',
      description: 'Get a list of cases.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.picklist(['open', 'resolved'])),
        subject_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        subject_type: v.optional(v.literal('legal_entity')),
      }),
    )
    .output(v.array(CaseSchema)),
  getApiCasesId: oc
    .route({
      method: 'GET',
      path: '/api/cases/{id}',
      tags: ['Case'],
      summary: 'get case',
      description: 'Get details on a single case.',
      successDescription: 'successful',
    })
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
    .output(CaseSchema),
  getApiConnectionLegalEntities: oc
    .route({
      method: 'GET',
      path: '/api/connection_legal_entities',
      tags: ['ConnectionLegalEntity'],
      summary: 'list connection_legal_entities',
      description: 'Get a list of all connection legal entities.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        legal_entity_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(
          v.picklist(['completed', 'denied', 'failed', 'processing', 'suspended']),
        ),
      }),
    )
    .output(v.array(ConnectionLegalEntitySchema)),
  postApiConnectionLegalEntities: oc
    .route({
      method: 'POST',
      path: '/api/connection_legal_entities',
      tags: ['ConnectionLegalEntity'],
      summary: 'create connection_legal_entity',
      description: 'Create a connection legal entity.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(ConnectionLegalEntityCreateRequestSchema)
    .output(ConnectionLegalEntitySchema),
  getApiConnectionLegalEntitiesId: oc
    .route({
      method: 'GET',
      path: '/api/connection_legal_entities/{id}',
      tags: ['ConnectionLegalEntity'],
      summary: 'get connection_legal_entity',
      description: 'Get details on a single connection legal entity.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(ConnectionLegalEntitySchema),
  patchApiConnectionLegalEntitiesId: oc
    .route({
      method: 'PATCH',
      path: '/api/connection_legal_entities/{id}',
      tags: ['ConnectionLegalEntity'],
      summary: 'update connection_legal_entity',
      description: 'Update a connection legal entity.',
      successDescription: 'successful',
    })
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
    .output(ConnectionLegalEntitySchema),
  getApiConnections: oc
    .route({
      method: 'GET',
      path: '/api/connections',
      tags: ['Connection'],
      summary: 'list connections',
      description: 'Get a list of all connections.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        entity: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        vendor_customer_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(ConnectionSchema)),
  getApiCounterparties: oc
    .route({
      method: 'GET',
      path: '/api/counterparties',
      tags: ['Counterparty'],
      summary: 'list counterparties',
      description: 'Get a paginated list of all counterparties.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        created_at_lower_bound: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_upper_bound: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.email())),
        external_id: v.optional(v.string()),
        legal_entity_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(CounterpartySchema)),
  postApiCounterparties: oc
    .route({
      method: 'POST',
      path: '/api/counterparties',
      tags: ['Counterparty'],
      summary: 'create counterparty',
      description: 'Create a new counterparty.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(CounterpartyCreateRequestSchema)
    .output(CounterpartySchema),
  getApiCounterpartiesId: oc
    .route({
      method: 'GET',
      path: '/api/counterparties/{id}',
      tags: ['Counterparty'],
      summary: 'show counterparty',
      description: 'Get details on a single counterparty.',
      successDescription: 'successful',
    })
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
    .output(CounterpartySchema),
  deleteApiCounterpartiesId: oc
    .route({
      method: 'DELETE',
      path: '/api/counterparties/{id}',
      tags: ['Counterparty'],
      summary: 'delete counterparty',
      description: 'Deletes a given counterparty.',
      successStatus: 204,
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchApiCounterpartiesId: oc
    .route({
      method: 'PATCH',
      path: '/api/counterparties/{id}',
      tags: ['Counterparty'],
      summary: 'update counterparty',
      description: 'Updates a given counterparty with new information.',
      successDescription: 'successful',
    })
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
    .output(CounterpartySchema),
  postApiCounterpartiesIdCollectAccount: oc
    .route({
      method: 'POST',
      path: '/api/counterparties/{id}/collect_account',
      tags: ['Counterparty'],
      summary: 'collect account details',
      description: 'Send an email requesting account details.',
      successDescription: 'successful',
    })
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
    .output(CounterpartyCollectAccountResponseSchema),
  getApiDocuments: oc
    .route({
      method: 'GET',
      path: '/api/documents',
      tags: ['Document'],
      summary: 'list documents',
      description: 'Get a list of documents.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        documentable_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        documentable_type: v.optional(
          v.picklist([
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(DocumentSchema)),
  postApiDocuments: oc
    .route({
      method: 'POST',
      path: '/api/documents',
      tags: ['Document'],
      summary: 'create document',
      description: 'Create a document.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .output(DocumentSchema),
  getApiDocumentsId: oc
    .route({
      method: 'GET',
      path: '/api/documents/{id}',
      tags: ['Document'],
      summary: 'get document',
      description: 'Get an existing document.',
      successDescription: 'successful',
    })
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
    .output(DocumentSchema),
  getApiDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/api/documents/{id}/download',
      tags: ['Document'],
      summary: 'download document',
      description: 'Download an existing document.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getApiEmbeddableFlows: oc
    .route({
      method: 'GET',
      path: '/api/embeddable_flows',
      tags: ['EmbeddableFlow'],
      summary: 'list embeddable_flows',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.string()),
        template: v.optional(
          v.picklist(['legal_entity_onboarding', 'account_collection', 'payment']),
        ),
      }),
    )
    .output(v.array(EmbeddableFlowSchema)),
  postApiEmbeddableFlows: oc
    .route({
      method: 'POST',
      path: '/api/embeddable_flows',
      tags: ['EmbeddableFlow'],
      summary: 'create embeddable_flow',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(EmbeddableFlowCreateRequestSchema)
    .output(EmbeddableFlowSchema),
  getApiEmbeddableFlowsId: oc
    .route({
      method: 'GET',
      path: '/api/embeddable_flows/{id}',
      tags: ['EmbeddableFlow'],
      summary: 'get embeddable_flow',
      successDescription: 'successful',
    })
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
    .output(EmbeddableFlowSchema),
  patchApiEmbeddableFlowsId: oc
    .route({
      method: 'PATCH',
      path: '/api/embeddable_flows/{id}',
      tags: ['EmbeddableFlow'],
      summary: 'update embeddable_flow',
      successDescription: 'successful',
    })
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
    .output(EmbeddableFlowSchema),
  getApiEvents: oc
    .route({
      method: 'GET',
      path: '/api/events',
      tags: ['Event'],
      summary: 'list events',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        entity_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        event_name: v.optional(v.string()),
        event_time_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        event_time_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resource: v.optional(v.string()),
      }),
    )
    .output(v.array(EventSchema)),
  getApiEventsId: oc
    .route({
      method: 'GET',
      path: '/api/events/{id}',
      tags: ['Event'],
      summary: 'get event',
      successDescription: 'successful',
    })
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
    .output(EventSchema),
  getApiExpectedPayments: oc
    .route({
      method: 'GET',
      path: '/api/expected_payments',
      tags: ['ExpectedPayment'],
      summary: 'list expected_payments',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at_lower_bound: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_upper_bound: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['credit', 'debit'])),
        external_id: v.optional(v.string()),
        internal_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(
          v.picklist(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
        ),
        type: v.optional(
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
        updated_at_lower_bound: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updated_at_upper_bound: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(ExpectedPaymentSchema)),
  postApiExpectedPayments: oc
    .route({
      method: 'POST',
      path: '/api/expected_payments',
      tags: ['ExpectedPayment'],
      summary: 'create expected payment',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(ExpectedPaymentCreateRequestSchema)
    .output(ExpectedPaymentSchema),
  getApiExpectedPaymentsId: oc
    .route({
      method: 'GET',
      path: '/api/expected_payments/{id}',
      tags: ['ExpectedPayment'],
      summary: 'get expected payment',
      successDescription: 'successful',
    })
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
    .output(ExpectedPaymentSchema),
  deleteApiExpectedPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/expected_payments/{id}',
      tags: ['ExpectedPayment'],
      summary: 'delete expected payment',
      successDescription: 'successful',
    })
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
    .output(ExpectedPaymentSchema),
  patchApiExpectedPaymentsId: oc
    .route({
      method: 'PATCH',
      path: '/api/expected_payments/{id}',
      tags: ['ExpectedPayment'],
      summary: 'update expected payment',
      successDescription: 'successful',
    })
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
    .output(ExpectedPaymentSchema),
  getApiExternalAccounts: oc
    .route({
      method: 'GET',
      path: '/api/external_accounts',
      tags: ['ExternalAccount'],
      summary: 'list external accounts',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        external_id: v.optional(v.string()),
        party_name: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(ExternalAccountSchema)),
  postApiExternalAccounts: oc
    .route({
      method: 'POST',
      path: '/api/external_accounts',
      tags: ['ExternalAccount'],
      summary: 'create external account',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(ExternalAccountCreateRequestSchema)
    .output(ExternalAccountSchema),
  getApiExternalAccountsId: oc
    .route({
      method: 'GET',
      path: '/api/external_accounts/{id}',
      tags: ['ExternalAccount'],
      summary: 'show external account',
      successDescription: 'successful',
    })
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
    .output(ExternalAccountSchema),
  deleteApiExternalAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/api/external_accounts/{id}',
      tags: ['ExternalAccount'],
      summary: 'delete external account',
      successStatus: 204,
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchApiExternalAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/api/external_accounts/{id}',
      tags: ['ExternalAccount'],
      summary: 'update external account',
      successDescription: 'successful',
    })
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
    .output(ExternalAccountSchema),
  postApiExternalAccountsIdCompleteVerification: oc
    .route({
      method: 'POST',
      path: '/api/external_accounts/{id}/complete_verification',
      tags: ['ExternalAccount'],
      summary: 'complete verification of external account',
      successDescription: 'successful',
    })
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
    .output(ExternalAccountSchema),
  postApiExternalAccountsIdVerify: oc
    .route({
      method: 'POST',
      path: '/api/external_accounts/{id}/verify',
      tags: ['ExternalAccount'],
      summary: 'verify external account',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        currency: v.optional(CurrencySchema),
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
    .output(v.union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema])),
  getApiForeignExchangeQuotes: oc
    .route({
      method: 'GET',
      path: '/api/foreign_exchange_quotes',
      tags: ['ForeignExchangeQuote'],
      summary: 'list foreign_exchange_quotes',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        base_currency: v.optional(v.string()),
        effective_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        effective_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        internal_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        target_currency: v.optional(v.string()),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(ForeignExchangeQuoteSchema)),
  postApiForeignExchangeQuotes: oc
    .route({
      method: 'POST',
      path: '/api/foreign_exchange_quotes',
      tags: ['ForeignExchangeQuote'],
      summary: 'create foreign_exchange_quote',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(ForeignExchangeQuoteCreateRequestSchema)
    .output(ForeignExchangeQuoteSchema),
  getApiForeignExchangeQuotesId: oc
    .route({
      method: 'GET',
      path: '/api/foreign_exchange_quotes/{id}',
      tags: ['ForeignExchangeQuote'],
      summary: 'get foreign_exchange_quote',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(ForeignExchangeQuoteSchema),
  getApiHolds: oc
    .route({
      method: 'GET',
      path: '/api/holds',
      tags: ['Hold'],
      summary: 'list holds',
      description: 'Get a list of holds.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.nullable(v.picklist(['active', 'resolved']))),
        target_id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        target_type: v.optional(v.nullable(v.literal('payment_order'))),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(HoldSchema)),
  postApiHolds: oc
    .route({
      method: 'POST',
      path: '/api/holds',
      tags: ['Hold'],
      summary: 'create hold',
      description: 'Create a new hold',
      successStatus: 201,
      successDescription: 'created',
    })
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
    .output(HoldSchema),
  getApiHoldsId: oc
    .route({
      method: 'GET',
      path: '/api/holds/{id}',
      tags: ['Hold'],
      summary: 'show hold',
      description: 'Get a specific hold',
      successDescription: 'successful',
    })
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
    .output(HoldSchema),
  patchApiHoldsId: oc
    .route({
      method: 'PATCH',
      path: '/api/holds/{id}',
      tags: ['Hold'],
      summary: 'update hold',
      description: 'Update a hold',
      successDescription: 'successful',
    })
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
    .output(HoldSchema),
  postApiIdentifications: oc
    .route({
      method: 'POST',
      path: '/api/identifications',
      tags: ['Identification'],
      summary: 'create identification',
      description: 'Create an Identification for a Legal Entity.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(StandaloneIdentificationCreateRequestSchema)
    .output(IdentificationSchema),
  getApiIdentificationsId: oc
    .route({
      method: 'GET',
      path: '/api/identifications/{id}',
      tags: ['Identification'],
      summary: 'get identification',
      description: 'Get an existing Identification.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(IdentificationSchema),
  patchApiIdentificationsId: oc
    .route({
      method: 'PATCH',
      path: '/api/identifications/{id}',
      tags: ['Identification'],
      summary: 'update identification',
      description: 'Update an existing Identification.',
      successDescription: 'successful',
    })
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
    .output(IdentificationSchema),
  getApiIncomingPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/api/incoming_payment_details',
      tags: ['IncomingPaymentDetail'],
      summary: 'list incoming payment_details',
      description: 'Get a list of Incoming Payment Details.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        as_of_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        as_of_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['credit', 'debit'])),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.picklist(['completed', 'failed', 'held', 'pending', 'returned'])),
        subtype: v.optional(v.string()),
        type: v.optional(
          v.picklist([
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
        virtual_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(IncomingPaymentDetailSchema)),
  getApiIncomingPaymentDetailsId: oc
    .route({
      method: 'GET',
      path: '/api/incoming_payment_details/{id}',
      tags: ['IncomingPaymentDetail'],
      summary: 'get incoming payment detail',
      description: 'Get an existing Incoming Payment Detail.',
      successDescription: 'successful',
    })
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
    .output(IncomingPaymentDetailSchema),
  patchApiIncomingPaymentDetailsId: oc
    .route({
      method: 'PATCH',
      path: '/api/incoming_payment_details/{id}',
      tags: ['IncomingPaymentDetail'],
      summary: 'update incoming payment detail',
      description: 'Update an existing Incoming Payment Detail.',
      successDescription: 'successful',
    })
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
    .output(IncomingPaymentDetailSchema),
  getApiInternalAccounts: oc
    .route({
      method: 'GET',
      path: '/api/internal_accounts',
      tags: ['InternalAccount'],
      summary: 'list internal accounts',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        currency: v.optional(CurrencySchema),
        external_id: v.optional(v.string()),
        legal_entity_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payment_direction: v.optional(v.picklist(['credit', 'debit'])),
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(
          v.picklist(['active', 'pending_activation', 'suspended', 'pending_closure', 'closed']),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(InternalAccountSchema)),
  postApiInternalAccounts: oc
    .route({
      method: 'POST',
      path: '/api/internal_accounts',
      tags: ['InternalAccount'],
      summary: 'create internal account',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(InternalAccountCreateRequestSchema)
    .output(InternalAccountSchema),
  getApiInternalAccountsId: oc
    .route({
      method: 'GET',
      path: '/api/internal_accounts/{id}',
      tags: ['InternalAccount'],
      summary: 'get internal account',
      successDescription: 'successful',
    })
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
    .output(InternalAccountSchema),
  patchApiInternalAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/api/internal_accounts/{id}',
      tags: ['InternalAccount'],
      summary: 'update internal account',
      successDescription: 'successful',
    })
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
    .output(InternalAccountSchema),
  postApiInternalAccountsIdRequestClosure: oc
    .route({
      method: 'POST',
      path: '/api/internal_accounts/{id}/request_closure',
      tags: ['InternalAccount'],
      summary: 'request closure of internal account',
      description:
        'This endpoint has been deprecated. Request closure with PATCH /api/internal_accounts/{id} and status: "pending_closure".',
      deprecated: true,
      successDescription: 'successful',
    })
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
    .output(InternalAccountSchema),
  patchApiInternalAccountsInternalAccountIdAccountCapabilitiesId: oc
    .route({
      method: 'PATCH',
      path: '/api/internal_accounts/{internal_account_id}/account_capabilities/{id}',
      tags: ['AccountCapability'],
      summary: 'update account_capability',
      successDescription: 'successful',
    })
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
    .output(AccountCapabilitySchema),
  getApiInternalAccountsInternalAccountIdBalanceReports: oc
    .route({
      method: 'GET',
      path: '/api/internal_accounts/{internal_account_id}/balance_reports',
      tags: ['BalanceReport'],
      summary: 'list balance_reports',
      description: 'Get all balance reports for a given internal account.',
      successDescription: 'successful',
    })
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(BalanceReportSchema)),
  postApiInternalAccountsInternalAccountIdBalanceReports: oc
    .route({
      method: 'POST',
      path: '/api/internal_accounts/{internal_account_id}/balance_reports',
      tags: ['BalanceReport'],
      summary: 'create balance reports',
      successStatus: 201,
      successDescription: 'successful',
    })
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
    .output(BalanceReportSchema),
  getApiInternalAccountsInternalAccountIdBalanceReportsId: oc
    .route({
      method: 'GET',
      path: '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
      tags: ['BalanceReport'],
      summary: 'get balance_report',
      description: 'Get a single balance report for a given internal account.',
      successDescription: 'successful',
    })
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
    .output(BalanceReportSchema),
  deleteApiInternalAccountsInternalAccountIdBalanceReportsId: oc
    .route({
      method: 'DELETE',
      path: '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
      tags: ['BalanceReport'],
      summary: 'delete balance_report',
      description: 'Deletes a given balance report.',
      successStatus: 204,
      successDescription: 'no content',
    })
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
    ),
  getApiInvoices: oc
    .route({
      method: 'GET',
      path: '/api/invoices',
      tags: ['Invoice'],
      summary: 'list invoices',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        due_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        due_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        expected_payment_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        originating_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payment_order_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(
          v.picklist(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided']),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(InvoiceSchema)),
  postApiInvoices: oc
    .route({
      method: 'POST',
      path: '/api/invoices',
      tags: ['Invoice'],
      summary: 'create invoice',
      successDescription: 'successful',
    })
    .input(InvoiceCreateRequestSchema)
    .output(InvoiceSchema),
  getApiInvoicesId: oc
    .route({
      method: 'GET',
      path: '/api/invoices/{id}',
      tags: ['Invoice'],
      summary: 'get invoice',
      successDescription: 'successful',
    })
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
    .output(InvoiceSchema),
  patchApiInvoicesId: oc
    .route({
      method: 'PATCH',
      path: '/api/invoices/{id}',
      tags: ['Invoice'],
      summary: 'update invoice',
      successDescription: 'successful',
    })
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
        currency: v.optional(CurrencySchema),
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
    .output(InvoiceSchema),
  putApiInvoicesIdPaymentOrdersPaymentOrderId: oc
    .route({
      method: 'PUT',
      path: '/api/invoices/{id}/payment_orders/{payment_order_id}',
      tags: ['PaymentOrder'],
      summary: 'add payment_order_id to invoice',
      description: 'Add a payment order to an invoice.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string(), payment_order_id: v.string() })),
  getApiInvoicesInvoiceIdInvoiceLineItems: oc
    .route({
      method: 'GET',
      path: '/api/invoices/{invoice_id}/invoice_line_items',
      tags: ['InvoiceLineItem'],
      summary: 'list invoice_line_items',
      successDescription: 'successful',
    })
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(InvoiceLineItemSchema)),
  postApiInvoicesInvoiceIdInvoiceLineItems: oc
    .route({
      method: 'POST',
      path: '/api/invoices/{invoice_id}/invoice_line_items',
      tags: ['InvoiceLineItem'],
      summary: 'create invoice_line_item',
      successDescription: 'successful',
    })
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
    .output(InvoiceLineItemSchema),
  getApiInvoicesInvoiceIdInvoiceLineItemsId: oc
    .route({
      method: 'GET',
      path: '/api/invoices/{invoice_id}/invoice_line_items/{id}',
      tags: ['InvoiceLineItem'],
      summary: 'get invoice_line_item',
      successDescription: 'successful',
    })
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
    .output(InvoiceLineItemSchema),
  deleteApiInvoicesInvoiceIdInvoiceLineItemsId: oc
    .route({
      method: 'DELETE',
      path: '/api/invoices/{invoice_id}/invoice_line_items/{id}',
      tags: ['InvoiceLineItem'],
      summary: 'delete invoice_line_item',
      successDescription: 'successful',
    })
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
    .output(InvoiceLineItemSchema),
  patchApiInvoicesInvoiceIdInvoiceLineItemsId: oc
    .route({
      method: 'PATCH',
      path: '/api/invoices/{invoice_id}/invoice_line_items/{id}',
      tags: ['InvoiceLineItem'],
      summary: 'update invoice_line_item',
      successDescription: 'successful',
    })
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
    .output(InvoiceLineItemSchema),
  getApiJournalEntries: oc
    .route({
      method: 'GET',
      path: '/api/journal_entries',
      tags: ['JournalEntry'],
      summary: 'list journal_entries',
      description: 'Retrieve a list of journal entries',
      successDescription: 'successful - only returns entries for current organization',
    })
    .input(
      v.object({
        journal_report_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getApiJournalEntriesId: oc
    .route({
      method: 'GET',
      path: '/api/journal_entries/{id}',
      tags: ['JournalEntry'],
      summary: 'show journal_entry',
      description: 'Retrieve a specific journal entry',
      successDescription: 'successful - returns entry with all attributes',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getApiJournalReports: oc
    .route({
      method: 'GET',
      path: '/api/journal_reports',
      tags: ['JournalReport'],
      summary: 'list journal_reports',
      description: 'Retrieve a list of journal reports',
      successDescription: 'successful - returns list of journal reports',
    })
    .input(v.object({ status: v.optional(v.picklist(['draft', 'published', 'ready'])) })),
  getApiJournalReportsId: oc
    .route({
      method: 'GET',
      path: '/api/journal_reports/{id}',
      tags: ['JournalReport'],
      summary: 'show journal_report',
      description: 'Retrieve a specific journal report',
      successDescription: 'successful - returns journal report with empty metadata',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchApiJournalReportsId: oc
    .route({
      method: 'PATCH',
      path: '/api/journal_reports/{id}',
      tags: ['JournalReport'],
      summary: 'update journal_report',
      description: 'Update a journal report',
      successDescription: 'successful - updates metadata',
    })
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
    ),
  getApiJournalSources: oc
    .route({
      method: 'GET',
      path: '/api/journal_sources',
      tags: ['JournalSource'],
      summary: 'list journal_sources',
      description: 'Retrieve a list of journal sources',
      successDescription: 'successful - only returns sources for current organization',
    })
    .input(
      v.object({
        journal_entry_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        journal_report_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        source_type: v.optional(v.string()),
      }),
    ),
  getApiJournalSourcesId: oc
    .route({
      method: 'GET',
      path: '/api/journal_sources/{id}',
      tags: ['JournalSource'],
      summary: 'show journal_source',
      description: 'Retrieve a specific journal source',
      successDescription: 'successful - returns journal source with all attributes',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getApiLedgerAccountBalanceMonitors: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_balance_monitors',
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'list ledger_account_balance_monitors',
      description: 'Get a list of ledger account balance monitors.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        ledger_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerAccountBalanceMonitorSchema)),
  postApiLedgerAccountBalanceMonitors: oc
    .route({
      method: 'POST',
      path: '/api/ledger_account_balance_monitors',
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'create ledger_account_balance_monitor',
      description: 'Create a ledger account balance monitor.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerAccountBalanceMonitorCreateRequestSchema)
    .output(LedgerAccountBalanceMonitorSchema),
  getApiLedgerAccountBalanceMonitorsId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_balance_monitors/{id}',
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'get ledger_account_balance_monitor',
      description: 'Get details on a single ledger account balance monitor.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountBalanceMonitorSchema),
  deleteApiLedgerAccountBalanceMonitorsId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_balance_monitors/{id}',
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'delete ledger_account_balance_monitor',
      description: 'Delete a ledger account balance monitor.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountBalanceMonitorSchema),
  patchApiLedgerAccountBalanceMonitorsId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_account_balance_monitors/{id}',
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'update ledger_account_balance_monitor',
      description: 'Update a ledger account balance monitor.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountBalanceMonitorSchema),
  getApiLedgerAccountCategories: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_categories',
      tags: ['LedgerAccountCategory'],
      summary: 'list ledger_account_categories',
      description: 'Get a list of ledger account categories.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        balances: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                effective_at: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              }),
            ),
          ),
        ),
        currency: v.optional(v.string()),
        external_id: v.optional(v.string()),
        ledger_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        parent_ledger_account_category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'name[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerAccountCategorySchema)),
  postApiLedgerAccountCategories: oc
    .route({
      method: 'POST',
      path: '/api/ledger_account_categories',
      tags: ['LedgerAccountCategory'],
      summary: 'create ledger_account_category',
      description: 'Create a ledger account category.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerAccountCategoryCreateRequestSchema)
    .output(LedgerAccountCategorySchema),
  getApiLedgerAccountCategoriesId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_categories/{id}',
      tags: ['LedgerAccountCategory'],
      summary: 'get ledger_account_category',
      description: 'Get the details on a single ledger account category.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        balances: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
      }),
    )
    .output(LedgerAccountCategorySchema),
  deleteApiLedgerAccountCategoriesId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_categories/{id}',
      tags: ['LedgerAccountCategory'],
      summary: 'delete ledger_account_category',
      description: 'Delete a ledger account category.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountCategorySchema),
  patchApiLedgerAccountCategoriesId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_account_categories/{id}',
      tags: ['LedgerAccountCategory'],
      summary: 'update ledger_account_category',
      description: 'Update the details of a ledger account category.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountCategorySchema),
  putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: oc
    .route({
      method: 'PUT',
      path: '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'add ledger_account_category to ledger_account_category',
      description: 'Add a ledger account category to a ledger account category.',
      successDescription: 'successful',
    })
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
    ),
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'delete ledger_account_category from ledger_account_category',
      description: 'Delete a ledger account category from a ledger account category.',
      successDescription: 'successful',
    })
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
    ),
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: oc
    .route({
      method: 'PUT',
      path: '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'add ledger_account to ledger_account_category',
      description: 'Add a ledger account to a ledger account category.',
      successDescription: 'successful',
    })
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
    ),
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'remove ledger_account from ledger_account_category',
      description: 'Remove a ledger account from a ledger account category.',
      successDescription: 'successful',
    })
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
    ),
  getApiLedgerAccountSettlements: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_settlements',
      tags: ['LedgerAccountSettlement'],
      summary: 'list ledger_account_settlements',
      description: 'Get a list of ledger account settlements.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        created_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        ledger_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        settled_ledger_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        settlement_entry_direction: v.optional(v.string()),
        updated_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerAccountSettlementSchema)),
  postApiLedgerAccountSettlements: oc
    .route({
      method: 'POST',
      path: '/api/ledger_account_settlements',
      tags: ['LedgerAccountSettlement'],
      summary: 'create ledger_account_settlement',
      description: 'Create a ledger account settlement.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerAccountSettlementCreateRequestSchema)
    .output(LedgerAccountSettlementSchema),
  getApiLedgerAccountSettlementsId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_settlements/{id}',
      tags: ['LedgerAccountSettlement'],
      summary: 'get ledger_account_settlement',
      description: 'Get details on a single ledger account settlement.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountSettlementSchema),
  patchApiLedgerAccountSettlementsId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_account_settlements/{id}',
      tags: ['LedgerAccountSettlement'],
      summary: 'update ledger_account_settlement',
      description: 'Update the details of a ledger account settlement.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountSettlementSchema),
  deleteApiLedgerAccountSettlementsIdLedgerEntries: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_settlements/{id}/ledger_entries',
      tags: ['LedgerAccountSettlement'],
      summary: 'delete ledger_account_settlement_entries',
      description: 'Remove ledger entries from a draft ledger account settlement.',
      successDescription: 'successful',
    })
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
    ),
  patchApiLedgerAccountSettlementsIdLedgerEntries: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_account_settlements/{id}/ledger_entries',
      tags: ['LedgerAccountSettlement'],
      summary: 'patch ledger_account_settlement_entries',
      description: 'Add ledger entries to a draft ledger account settlement.',
      successDescription: 'successful',
    })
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
    ),
  postApiLedgerAccountStatements: oc
    .route({
      method: 'POST',
      path: '/api/ledger_account_statements',
      tags: ['LedgerAccountStatement'],
      summary: 'create ledger_account_statement',
      description: 'Create a ledger account statement.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerAccountStatementCreateRequestSchema)
    .output(LedgerAccountStatementSchema),
  getApiLedgerAccountStatementsId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_account_statements/{id}',
      tags: ['LedgerAccountStatement'],
      summary: 'get ledger_account_statement',
      description: 'Get details on a single ledger account statement.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountStatementSchema),
  getApiLedgerAccounts: oc
    .route({
      method: 'GET',
      path: '/api/ledger_accounts',
      tags: ['LedgerAccount'],
      summary: 'list ledger_accounts',
      description: 'Get a list of ledger accounts.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        available_balance_amount: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                not_eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
          ),
        ),
        balances: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        created_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        currency: v.optional(v.string()),
        external_id: v.optional(v.string()),
        ledger_account_category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        normal_balance: v.optional(v.picklist(['credit', 'debit'])),
        pending_balance_amount: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                not_eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        posted_balance_amount: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                not_eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'name[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerAccountSchema)),
  postApiLedgerAccounts: oc
    .route({
      method: 'POST',
      path: '/api/ledger_accounts',
      tags: ['LedgerAccount'],
      summary: 'create ledger_account',
      description: 'Create a ledger account.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerAccountCreateRequestSchema)
    .output(LedgerAccountSchema),
  getApiLedgerAccountsId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_accounts/{id}',
      tags: ['LedgerAccount'],
      summary: 'get ledger_account',
      description: 'Get details on a single ledger account.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.string(),
        balances: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                as_of_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                as_of_lock_version: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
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
          ),
        ),
      }),
    )
    .output(LedgerAccountSchema),
  deleteApiLedgerAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_accounts/{id}',
      tags: ['LedgerAccount'],
      summary: 'delete ledger_account',
      description: 'Delete a ledger account.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountSchema),
  patchApiLedgerAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_accounts/{id}',
      tags: ['LedgerAccount'],
      summary: 'update ledger_account',
      description: 'Update the details of a ledger account.',
      successDescription: 'successful',
    })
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
    .output(LedgerAccountSchema),
  getApiLedgerEntries: oc
    .route({
      method: 'GET',
      path: '/api/ledger_entries',
      tags: ['LedgerEntry'],
      summary: 'list ledger_entries',
      description: 'Get a list of all ledger entries.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        amount: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.object({
                eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
          ),
        ),
        as_of_lock_version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        direction: v.optional(v.picklist(['credit', 'debit'])),
        effective_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        effective_date: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          ),
        ),
        ledger_account_category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_lock_version: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        ledger_account_payout_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_settlement_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_statement_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                created_at: v.picklist(['asc', 'desc']),
                effective_at: v.picklist(['asc', 'desc']),
              }),
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        show_balances: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        show_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['pending', 'posted', 'archived'])),
        'status[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'posted', 'archived'])),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerEntrySchema)),
  getApiLedgerEntriesId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_entries/{id}',
      tags: ['LedgerEntry'],
      summary: 'get ledger_entry',
      description: 'Get details on a single ledger entry.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        show_balances: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(LedgerEntrySchema),
  patchApiLedgerEntriesId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_entries/{id}',
      tags: ['LedgerEntry'],
      summary: 'update ledger_entry',
      description: 'Update the details of a ledger entry.',
      successDescription: 'successful',
    })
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
    .output(LedgerEntrySchema),
  getApiLedgerTransactionVersions: oc
    .route({
      method: 'GET',
      path: '/api/ledger_transaction_versions',
      tags: ['LedgerTransaction'],
      summary: 'list ledger_transaction_versions',
      description: 'Get a list of ledger transaction versions.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        created_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        ledger_account_statement_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
      }),
    )
    .output(v.array(LedgerTransactionVersionSchema)),
  getApiLedgerTransactions: oc
    .route({
      method: 'GET',
      path: '/api/ledger_transactions',
      tags: ['LedgerTransaction'],
      summary: 'list ledger_transactions',
      description: 'Get a list of ledger transactions.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        amount: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.object({
                eq: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                gte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lt: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                lte: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              }),
            ),
          ),
        ),
        effective_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        effective_date: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        external_id: v.optional(v.string()),
        ledger_account_category_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_account_settlement_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledger_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledgerable_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ledgerable_type: v.optional(
          v.picklist([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ]),
        ),
        order_by: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
              v.strictObject({
                created_at: v.picklist(['asc', 'desc']),
                effective_at: v.picklist(['asc', 'desc']),
              }),
            ),
          ),
        ),
        partially_posts_ledger_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        posted_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        reverses_ledger_transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        status: v.optional(
          v.union([
            v.picklist(['pending', 'posted', 'archived']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'posted', 'archived'])),
            ),
          ]),
        ),
        updated_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerTransactionSchema)),
  postApiLedgerTransactions: oc
    .route({
      method: 'POST',
      path: '/api/ledger_transactions',
      tags: ['LedgerTransaction'],
      summary: 'create ledger_transaction',
      description: 'Create a ledger transaction.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerTransactionCreateRequestSchema)
    .output(LedgerTransactionSchema),
  getApiLedgerTransactionsId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_transactions/{id}',
      tags: ['LedgerTransaction'],
      summary: 'get ledger_transaction',
      description: 'Get details on a single ledger transaction.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(LedgerTransactionSchema),
  patchApiLedgerTransactionsId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledger_transactions/{id}',
      tags: ['LedgerTransaction'],
      summary: 'update ledger_transaction',
      description: 'Update the details of a ledger transaction.',
      successDescription: 'successful',
    })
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
    .output(LedgerTransactionSchema),
  postApiLedgerTransactionsIdPartialPost: oc
    .route({
      method: 'POST',
      path: '/api/ledger_transactions/{id}/partial_post',
      tags: ['LedgerTransaction'],
      summary: 'create ledger_transaction partial post',
      description: 'Create a ledger transaction that partially posts another ledger transaction.',
      successStatus: 201,
      successDescription: 'successful',
    })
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
    .output(LedgerTransactionSchema),
  postApiLedgerTransactionsIdReversal: oc
    .route({
      method: 'POST',
      path: '/api/ledger_transactions/{id}/reversal',
      tags: ['LedgerTransaction'],
      summary: 'create ledger_transaction reversal',
      description: 'Create a ledger transaction reversal.',
      successStatus: 201,
      successDescription: 'successful',
    })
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
    .output(LedgerTransactionSchema),
  getApiLedgerTransactionsIdVersions: oc
    .route({
      method: 'GET',
      path: '/api/ledger_transactions/{id}/versions',
      tags: ['LedgerTransaction'],
      summary: 'list ledger_transaction versions',
      description: 'Get a list of ledger transaction versions.',
      successDescription: 'successful',
    })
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
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerTransactionVersionSchema)),
  getApiLedgers: oc
    .route({
      method: 'GET',
      path: '/api/ledgers',
      tags: ['Ledger'],
      summary: 'list ledgers',
      description: 'Get a list of ledgers.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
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
        ),
        'id[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LedgerSchema)),
  postApiLedgers: oc
    .route({
      method: 'POST',
      path: '/api/ledgers',
      tags: ['Ledger'],
      summary: 'create ledger',
      description: 'Create a ledger.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LedgerCreateRequestSchema)
    .output(LedgerSchema),
  getApiLedgersId: oc
    .route({
      method: 'GET',
      path: '/api/ledgers/{id}',
      tags: ['Ledger'],
      summary: 'get ledger',
      description: 'Get details on a single ledger.',
      successDescription: 'successful',
    })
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
    .output(LedgerSchema),
  deleteApiLedgersId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledgers/{id}',
      tags: ['Ledger'],
      summary: 'delete ledger',
      description: 'Delete a ledger.',
      successDescription: 'successful',
    })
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
    .output(LedgerSchema),
  patchApiLedgersId: oc
    .route({
      method: 'PATCH',
      path: '/api/ledgers/{id}',
      tags: ['Ledger'],
      summary: 'update ledger',
      description: 'Update the details of a ledger.',
      successDescription: 'successful',
    })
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
    .output(LedgerSchema),
  getApiLegalEntities: oc
    .route({
      method: 'GET',
      path: '/api/legal_entities',
      tags: ['LegalEntity'],
      summary: 'list legal_entities',
      description: 'Get a list of all legal entities.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        external_id: v.optional(v.string()),
        legal_entity_type: v.optional(v.picklist(['business', 'individual'])),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        show_deleted: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'draft', 'active', 'suspended', 'denied'])),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(LegalEntitySchema)),
  postApiLegalEntities: oc
    .route({
      method: 'POST',
      path: '/api/legal_entities',
      tags: ['LegalEntity'],
      summary: 'create legal_entity',
      description: 'Create a legal entity. All country fields use ISO 3166-1 alpha-2 (e.g. US).',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LegalEntityCreateRequestSchema)
    .output(LegalEntitySchema),
  getApiLegalEntitiesId: oc
    .route({
      method: 'GET',
      path: '/api/legal_entities/{id}',
      tags: ['LegalEntity'],
      summary: 'get legal_entity',
      description: 'Get details on a single legal entity.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(LegalEntitySchema),
  patchApiLegalEntitiesId: oc
    .route({
      method: 'PATCH',
      path: '/api/legal_entities/{id}',
      tags: ['LegalEntity'],
      summary: 'update legal entity',
      description: 'Update a legal entity.',
      successDescription: 'successful',
    })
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
    .output(LegalEntitySchema),
  postApiLegalEntityAssociations: oc
    .route({
      method: 'POST',
      path: '/api/legal_entity_associations',
      tags: ['LegalEntityAssociation'],
      summary: 'create legal_entity_association',
      description: 'Add an associated legal entity to a business legal entity.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(LegalEntityAssociationCreateRequestSchema)
    .output(LegalEntityAssociationSchema),
  deleteApiLegalEntityAssociationsId: oc
    .route({
      method: 'DELETE',
      path: '/api/legal_entity_associations/{id}',
      tags: ['LegalEntityAssociation'],
      summary: 'delete legal_entity_association',
      description: 'Remove an associated legal entity from a business legal entity.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(LegalEntityAssociationSchema),
  getApiPaymentActions: oc
    .route({
      method: 'GET',
      path: '/api/payment_actions',
      tags: ['PaymentAction'],
      summary: 'list payment_actions',
      description: 'Get a list of all payment actions.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        actionable_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        actionable_type: v.optional(v.string()),
        after_cursor: v.optional(v.nullable(v.string())),
        created_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.partial(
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
          ),
        ),
        internal_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(
          v.picklist([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ]),
        ),
        type: v.optional(v.picklist(['void', 'stop', 'issue'])),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(PaymentActionSchema)),
  postApiPaymentActions: oc
    .route({
      method: 'POST',
      path: '/api/payment_actions',
      tags: ['PaymentAction'],
      summary: 'create payment_action',
      description: 'Create a payment action.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(PaymentActionCreateRequestSchema)
    .output(PaymentActionSchema),
  getApiPaymentActionsId: oc
    .route({
      method: 'GET',
      path: '/api/payment_actions/{id}',
      tags: ['PaymentAction'],
      summary: 'get payment_action',
      description: 'Get details on a single payment action.',
      successDescription: 'successful',
    })
    .input(v.object({ id: v.string() }))
    .output(PaymentActionSchema),
  patchApiPaymentActionsId: oc
    .route({
      method: 'PATCH',
      path: '/api/payment_actions/{id}',
      tags: ['PaymentAction'],
      summary: 'update payment_action',
      description: 'Update a single payment action.',
      successDescription: 'successful',
    })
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
    .output(PaymentActionSchema),
  getApiPaymentFlows: oc
    .route({
      method: 'GET',
      path: '/api/payment_flows',
      tags: ['PaymentFlow'],
      summary: 'list payment_flows',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        client_token: v.optional(v.string()),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        originating_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payment_order_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        receiving_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        status: v.optional(v.string()),
      }),
    )
    .output(v.array(PaymentFlowSchema)),
  postApiPaymentFlows: oc
    .route({
      method: 'POST',
      path: '/api/payment_flows',
      tags: ['PaymentFlow'],
      summary: 'create payment_flow',
      deprecated: true,
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(PaymentFlowCreateRequestSchema)
    .output(PaymentFlowSchema),
  getApiPaymentFlowsId: oc
    .route({
      method: 'GET',
      path: '/api/payment_flows/{id}',
      tags: ['PaymentFlow'],
      summary: 'get payment_flow',
      successDescription: 'successful',
    })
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
    .output(PaymentFlowSchema),
  patchApiPaymentFlowsId: oc
    .route({
      method: 'PATCH',
      path: '/api/payment_flows/{id}',
      tags: ['PaymentFlow'],
      summary: 'update payment_flow',
      successDescription: 'successful',
    })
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
    .output(PaymentFlowSchema),
  getApiPaymentOrders: oc
    .route({
      method: 'GET',
      path: '/api/payment_orders',
      tags: ['PaymentOrder'],
      summary: 'list payment orders',
      description: 'Get a list of all payment orders',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        direction: v.optional(v.picklist(['credit', 'debit'])),
        effective_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        effective_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        external_id: v.optional(v.string()),
        originating_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        priority: v.optional(v.picklist(['high', 'normal'])),
        process_after_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        process_after_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        reference_number: v.optional(v.string()),
        status: v.optional(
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
        ),
        transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        type: v.optional(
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
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(PaymentOrderSchema)),
  postApiPaymentOrders: oc
    .route({
      method: 'POST',
      path: '/api/payment_orders',
      tags: ['PaymentOrder'],
      summary: 'create payment order',
      description: 'Create a new Payment Order',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(PaymentOrderCreateRequestSchema)
    .output(PaymentOrderSchema),
  postApiPaymentOrdersCreateAsync: oc
    .route({
      method: 'POST',
      path: '/api/payment_orders/create_async',
      tags: ['PaymentOrder'],
      summary: 'create async payment order',
      description: 'Create a new payment order asynchronously',
      successStatus: 202,
      successDescription: 'successful',
    })
    .input(PaymentOrderAsyncCreateRequestSchema)
    .output(AsyncResponseSchema),
  getApiPaymentOrdersId: oc
    .route({
      method: 'GET',
      path: '/api/payment_orders/{id}',
      tags: ['PaymentOrder'],
      summary: 'get payment order',
      description: 'Get details on a single payment order',
      successDescription: 'successful',
    })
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
    .output(PaymentOrderSchema),
  patchApiPaymentOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/api/payment_orders/{id}',
      tags: ['PaymentOrder'],
      summary: 'update payment order',
      description: 'Update a payment order',
      successDescription: 'successful',
    })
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
        currency: v.optional(CurrencySchema),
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
    .output(PaymentOrderSchema),
  getApiPaymentOrdersPaymentOrderIdReversals: oc
    .route({
      method: 'GET',
      path: '/api/payment_orders/{payment_order_id}/reversals',
      tags: ['Reversal'],
      summary: 'list reversals',
      description: 'Get a list of all reversals of a payment order.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        payment_order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(ReversalSchema)),
  postApiPaymentOrdersPaymentOrderIdReversals: oc
    .route({
      method: 'POST',
      path: '/api/payment_orders/{payment_order_id}/reversals',
      tags: ['Reversal'],
      summary: 'create reversal',
      description: 'Create a reversal for a payment order.',
      successStatus: 201,
      successDescription: 'successful',
    })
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
        ledger_transaction: v.optional(LedgerTransactionCreateRequestSchema),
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
    .output(ReversalSchema),
  getApiPaymentOrdersPaymentOrderIdReversalsReversalId: oc
    .route({
      method: 'GET',
      path: '/api/payment_orders/{payment_order_id}/reversals/{reversal_id}',
      tags: ['Reversal'],
      summary: 'show reversal',
      description: 'Get details on a single reversal of a payment order.',
      successDescription: 'successful',
    })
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
    .output(ReversalSchema),
  getApiPaymentReferences: oc
    .route({
      method: 'GET',
      path: '/api/payment_references',
      tags: ['PaymentReference'],
      summary: 'list payment_references',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        reference_number: v.optional(v.string()),
        referenceable_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        referenceable_type: v.optional(
          v.picklist([
            'payment_order',
            'return',
            'reversal',
            'incoming_payment_detail',
            'transaction',
          ]),
        ),
      }),
    )
    .output(v.array(PaymentReferenceObjectSchema)),
  getApiPaymentReferencesId: oc
    .route({
      method: 'GET',
      path: '/api/payment_references/{id}',
      tags: ['PaymentReference'],
      summary: 'get payment_reference',
      successDescription: 'successful',
    })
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
    .output(PaymentReferenceObjectSchema),
  getApiPing: oc
    .route({
      method: 'GET',
      path: '/api/ping',
      tags: ['Ping'],
      summary: 'ping api',
      description:
        'A test endpoint often used to confirm credentials and headers are being passed in correctly.',
      successDescription: 'successful',
    })
    .output(PingResponseSchema),
  getApiReturns: oc
    .route({
      method: 'GET',
      path: '/api/returns',
      tags: ['Return'],
      summary: 'list returns',
      description: 'Get a list of returns.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        internal_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        returnable_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        returnable_type: v.optional(
          v.picklist(['incoming_payment_detail', 'payment_order', 'return', 'reversal']),
        ),
      }),
    )
    .output(v.array(ReturnSchema)),
  postApiReturns: oc
    .route({
      method: 'POST',
      path: '/api/returns',
      tags: ['Return'],
      summary: 'create return',
      description: 'Create a return.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(ReturnCreateRequestSchema)
    .output(ReturnSchema),
  getApiReturnsId: oc
    .route({
      method: 'GET',
      path: '/api/returns/{id}',
      tags: ['Return'],
      summary: 'show return',
      description: 'Get a single return.',
      successDescription: 'successful',
    })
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
    .output(ReturnSchema),
  patchApiSimulationsCasesIdResolve: oc
    .route({
      method: 'PATCH',
      path: '/api/simulations/cases/{id}/resolve',
      tags: ['Case'],
      summary: 'resolve case simulation',
      description: 'Resolve a simulated compliance case (sandbox only)',
      successStatus: 202,
      successDescription: 'process started',
    })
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
    .output(CaseSchema),
  postApiSimulationsIncomingPaymentDetailsCreateAsync: oc
    .route({
      method: 'POST',
      path: '/api/simulations/incoming_payment_details/create_async',
      tags: ['IncomingPaymentDetail'],
      summary: 'create async incoming payment detail',
      description: 'Simulate Incoming Payment Detail',
      successStatus: 202,
      successDescription:
        'For lockbox check simulations, the incoming payment detail is created asynchronously, so the response echoes the request without an `id`.',
    })
    .input(IncomingPaymentDetailCreateRequestSchema)
    .output(IncomingPaymentDetailSchema),
  patchApiSimulationsLegalEntitiesIdUpdateStatus: oc
    .route({
      method: 'PATCH',
      path: '/api/simulations/legal_entities/{id}/update_status',
      tags: ['LegalEntity'],
      summary: 'update legal entity status',
      description: 'Update Legal Entity Status (sandbox only)',
      successStatus: 202,
      successDescription: 'process started',
    })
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
    .output(LegalEntitySchema),
  getApiTransactionLineItems: oc
    .route({
      method: 'GET',
      path: '/api/transaction_line_items',
      tags: ['TransactionLineItem'],
      summary: 'list transaction_line_items',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        transaction_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        type: v.optional(v.nullable(v.picklist(['originating', 'receiving']))),
      }),
    )
    .output(v.array(TransactionLineItemSchema)),
  postApiTransactionLineItems: oc
    .route({
      method: 'POST',
      path: '/api/transaction_line_items',
      tags: ['TransactionLineItem'],
      summary: 'create transaction line items',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(TransactionLineItemCreateRequestSchema)
    .output(TransactionLineItemSchema),
  getApiTransactionLineItemsId: oc
    .route({
      method: 'GET',
      path: '/api/transaction_line_items/{id}',
      tags: ['TransactionLineItem'],
      summary: 'get transaction line item',
      successDescription: 'successful',
    })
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
    .output(TransactionLineItemSchema),
  deleteApiTransactionLineItemsId: oc
    .route({
      method: 'DELETE',
      path: '/api/transaction_line_items/{id}',
      tags: ['TransactionLineItem'],
      summary: 'delete transaction line item',
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getApiTransactions: oc
    .route({
      method: 'GET',
      path: '/api/transactions',
      tags: ['Transaction'],
      summary: 'list transactions',
      description: 'Get a list of all transactions.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        as_of_date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        as_of_date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
        description: v.optional(v.string()),
        direction: v.optional(v.string()),
        internal_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payment_type: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        posted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        vendor_id: v.optional(v.string()),
        virtual_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(TransactionSchema)),
  postApiTransactions: oc
    .route({
      method: 'POST',
      path: '/api/transactions',
      tags: ['Transaction'],
      summary: 'create transaction',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(TransactionCreateRequestSchema)
    .output(TransactionSchema),
  getApiTransactionsId: oc
    .route({
      method: 'GET',
      path: '/api/transactions/{id}',
      tags: ['Transaction'],
      summary: 'get transaction',
      description: 'Get details on a single transaction.',
      successDescription: 'successful',
    })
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
    .output(TransactionSchema),
  deleteApiTransactionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/transactions/{id}',
      tags: ['Transaction'],
      summary: 'delete transaction',
      successStatus: 204,
      successDescription: 'successful',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchApiTransactionsId: oc
    .route({
      method: 'PATCH',
      path: '/api/transactions/{id}',
      tags: ['Transaction'],
      summary: 'update transaction',
      description: 'Update a single transaction.',
      successDescription: 'successful',
    })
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
    .output(TransactionSchema),
  getApiTransactionsTransactionIdLineItems: oc
    .route({
      method: 'GET',
      path: '/api/transactions/{transaction_id}/line_items',
      tags: ['TransactionLineItem'],
      summary: 'list transaction_line_items',
      description: 'This endpoint has been deprecated in favor of /api/transaction_line_items',
      deprecated: true,
      successDescription: 'successful',
    })
    .input(
      v.object({
        transaction_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_cursor: v.optional(v.nullable(v.string())),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        type: v.optional(v.nullable(v.picklist(['originating', 'receiving']))),
      }),
    )
    .output(v.array(TransactionLineItemSchema)),
  getApiValidationsRoutingNumbers: oc
    .route({
      method: 'GET',
      path: '/api/validations/routing_numbers',
      tags: ['Validation'],
      summary: 'validate routing numbers',
      description:
        'Validates the routing number information supplied without creating a routing detail',
      successDescription: 'successful valid routing number and type',
    })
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
    .output(RoutingNumberLookupRequestSchema),
  getApiVirtualAccountSettings: oc
    .route({
      method: 'GET',
      path: '/api/virtual_account_settings',
      tags: ['VirtualAccountSetting'],
      summary: 'list virtual_account_settings',
      description: 'List virtual account settings.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        external_id: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(VirtualAccountSettingSchema)),
  postApiVirtualAccountSettings: oc
    .route({
      method: 'POST',
      path: '/api/virtual_account_settings',
      tags: ['VirtualAccountSetting'],
      summary: 'create virtual_account_setting',
      description: 'Create a virtual account setting.',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(VirtualAccountSettingCreateRequestSchema)
    .output(VirtualAccountSettingSchema),
  getApiVirtualAccounts: oc
    .route({
      method: 'GET',
      path: '/api/virtual_accounts',
      tags: ['VirtualAccount'],
      summary: 'list virtual_accounts',
      description: 'Get a list of virtual accounts.',
      successDescription: 'successful',
    })
    .input(
      v.object({
        after_cursor: v.optional(v.nullable(v.string())),
        counterparty_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        external_id: v.optional(v.string()),
        internal_account_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
      }),
    )
    .output(v.array(VirtualAccountSchema)),
  postApiVirtualAccounts: oc
    .route({
      method: 'POST',
      path: '/api/virtual_accounts',
      tags: ['VirtualAccount'],
      summary: 'create virtual_account',
      successStatus: 201,
      successDescription: 'successful',
    })
    .input(VirtualAccountCreateRequestSchema)
    .output(VirtualAccountSchema),
  getApiVirtualAccountsId: oc
    .route({
      method: 'GET',
      path: '/api/virtual_accounts/{id}',
      tags: ['VirtualAccount'],
      summary: 'get virtual_account',
      successDescription: 'successful',
    })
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
    .output(VirtualAccountSchema),
  deleteApiVirtualAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/api/virtual_accounts/{id}',
      tags: ['VirtualAccount'],
      summary: 'delete virtual_account',
      successDescription: 'successful',
    })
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
    .output(VirtualAccountSchema),
  patchApiVirtualAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/api/virtual_accounts/{id}',
      tags: ['VirtualAccount'],
      summary: 'update virtual_account',
      successDescription: 'successful',
    })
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
    .output(VirtualAccountSchema),
  getApiAccountsTypeAccountIdAccountDetails: oc
    .route({
      method: 'GET',
      path: '/api/{accounts_type}/{account_id}/account_details',
      tags: ['AccountDetail'],
      summary: 'list account_details',
      description: 'Get a list of account details for a single internal or external account.',
      successDescription: 'successful',
    })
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(AccountDetailSchema)),
  postApiAccountsTypeAccountIdAccountDetails: oc
    .route({
      method: 'POST',
      path: '/api/{accounts_type}/{account_id}/account_details',
      tags: ['AccountDetail'],
      summary: 'create account_detail',
      description: 'Create an account detail for an external account.',
      successStatus: 201,
      successDescription: 'successful',
    })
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
    .output(AccountDetailSchema),
  getApiAccountsTypeAccountIdAccountDetailsId: oc
    .route({
      method: 'GET',
      path: '/api/{accounts_type}/{account_id}/account_details/{id}',
      tags: ['AccountDetail'],
      summary: 'get account_detail',
      description: 'Get a single account detail for a single internal or external account.',
      successDescription: 'successful',
    })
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
    .output(AccountDetailSchema),
  deleteApiAccountsTypeAccountIdAccountDetailsId: oc
    .route({
      method: 'DELETE',
      path: '/api/{accounts_type}/{account_id}/account_details/{id}',
      tags: ['AccountDetail'],
      summary: 'delete account_detail',
      description: 'Delete a single account detail for an external account.',
      successStatus: 204,
      successDescription: 'successful',
    })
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
    ),
  getApiAccountsTypeAccountIdRoutingDetails: oc
    .route({
      method: 'GET',
      path: '/api/{accounts_type}/{account_id}/routing_details',
      tags: ['RoutingDetail'],
      summary: 'list routing_details',
      description: 'Get a list of routing details for a single internal or external account.',
      successDescription: 'successful',
    })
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(RoutingDetailSchema)),
  postApiAccountsTypeAccountIdRoutingDetails: oc
    .route({
      method: 'POST',
      path: '/api/{accounts_type}/{account_id}/routing_details',
      tags: ['RoutingDetail'],
      summary: 'create routing_detail',
      description: 'Create a routing detail for a single external account.',
      successStatus: 201,
      successDescription: 'successful',
    })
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
    .output(RoutingDetailSchema),
  getApiAccountsTypeAccountIdRoutingDetailsId: oc
    .route({
      method: 'GET',
      path: '/api/{accounts_type}/{account_id}/routing_details/{id}',
      tags: ['RoutingDetail'],
      summary: 'get routing_detail',
      description: 'Get a single routing detail for a single internal or external account.',
      successDescription: 'successful',
    })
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
    .output(RoutingDetailSchema),
  deleteApiAccountsTypeAccountIdRoutingDetailsId: oc
    .route({
      method: 'DELETE',
      path: '/api/{accounts_type}/{account_id}/routing_details/{id}',
      tags: ['RoutingDetail'],
      summary: 'delete routing_detail',
      description: 'Delete a routing detail for a single external account.',
      successStatus: 204,
      successDescription: 'successful',
    })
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
    ),
  getApiDocumentableTypeDocumentableIdDocuments: oc
    .route({
      method: 'GET',
      path: '/api/{documentable_type}/{documentable_id}/documents',
      tags: ['Document'],
      summary: 'list documents - nested path (legacy)',
      description: 'Get a list of documents.',
      successDescription: 'successful',
    })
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(DocumentSchema)),
  postApiDocumentableTypeDocumentableIdDocuments: oc
    .route({
      method: 'POST',
      path: '/api/{documentable_type}/{documentable_id}/documents',
      tags: ['Document'],
      summary: 'create document - nested path (legacy)',
      description: 'Create a document.',
      successStatus: 201,
      successDescription: 'successful',
    })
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
    .output(DocumentSchema),
  getApiDocumentableTypeDocumentableIdDocumentsId: oc
    .route({
      method: 'GET',
      path: '/api/{documentable_type}/{documentable_id}/documents/{id}',
      tags: ['Document'],
      summary: 'get document - nested path (legacy)',
      description: 'Get an existing document.',
      successDescription: 'successful',
    })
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
    .output(DocumentSchema),
  getApiDocumentableTypeDocumentableIdDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/api/{documentable_type}/{documentable_id}/documents/{id}/download',
      tags: ['Document'],
      summary: 'download document - nested path (legacy)',
      description: 'Download an existing document.',
    })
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
    ),
  getApiItemizableTypeItemizableIdLineItems: oc
    .route({
      method: 'GET',
      path: '/api/{itemizable_type}/{itemizable_id}/line_items',
      tags: ['LineItem'],
      summary: 'list line items',
      description: 'Get a list of line items',
      successDescription: 'successful',
    })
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
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.array(LineItemSchema)),
  getApiItemizableTypeItemizableIdLineItemsId: oc
    .route({
      method: 'GET',
      path: '/api/{itemizable_type}/{itemizable_id}/line_items/{id}',
      tags: ['LineItem'],
      summary: 'get line item',
      description: 'Get a single line item',
      successDescription: 'successful',
    })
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
    .output(LineItemSchema),
  patchApiItemizableTypeItemizableIdLineItemsId: oc
    .route({
      method: 'PATCH',
      path: '/api/{itemizable_type}/{itemizable_id}/line_items/{id}',
      tags: ['LineItem'],
      summary: 'update line item',
      successDescription: 'successful',
    })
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
    .output(LineItemSchema),
}
