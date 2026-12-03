import { oc } from '@orpc/contract'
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        client_token: z.string().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountCollectionFlowSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        action_type: z.enum(['create', 'update', 'delete']).exactOptional(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BulkRequestSchema)),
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
    .input(z.object({ id: z.string() }))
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        request_id: z.uuid().exactOptional(),
        request_type: z.literal('bulk_request').exactOptional(),
        status: z.enum(['pending', 'successful', 'failed']).exactOptional(),
      }),
    )
    .output(z.array(BulkResultSchema)),
  getApiBulkResultsId: oc
    .route({
      method: 'GET',
      path: '/api/bulk_results/{id}',
      tags: ['BulkResult'],
      summary: 'get bulk_result',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.string() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['open', 'resolved']).exactOptional(),
        subject_id: z.uuid().exactOptional(),
        subject_type: z.literal('legal_entity').exactOptional(),
      }),
    )
    .output(z.array(CaseSchema)),
  getApiCasesId: oc
    .route({
      method: 'GET',
      path: '/api/cases/{id}',
      tags: ['Case'],
      summary: 'get case',
      description: 'Get details on a single case.',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        connection_id: z.uuid().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['completed', 'denied', 'failed', 'processing', 'suspended'])
          .exactOptional(),
      }),
    )
    .output(z.array(ConnectionLegalEntitySchema)),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.string(),
        status: z
          .literal('processing')
          .meta({ description: 'The status of the connection legal entity.' })
          .exactOptional(),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vendor_customer_id: z.uuid().exactOptional(),
      }),
    )
    .output(z.array(ConnectionSchema)),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.email().exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CounterpartySchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DocumentSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(DocumentSchema),
  getApiDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/api/documents/{id}/download',
      tags: ['Document'],
      summary: 'download document',
      description: 'Download an existing document.',
    })
    .input(z.object({ id: z.uuid() })),
  getApiEmbeddableFlows: oc
    .route({
      method: 'GET',
      path: '/api/embeddable_flows',
      tags: ['EmbeddableFlow'],
      summary: 'list embeddable_flows',
      successDescription: 'successful',
    })
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        template: z
          .enum(['legal_entity_onboarding', 'account_collection', 'payment'])
          .exactOptional(),
      }),
    )
    .output(z.array(EmbeddableFlowSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity_id: z.uuid().exactOptional(),
        event_name: z.string().exactOptional(),
        event_time_end: z.iso.datetime({ offset: true }).exactOptional(),
        event_time_start: z.iso.datetime({ offset: true }).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resource: z.string().exactOptional(),
      }),
    )
    .output(z.array(EventSchema)),
  getApiEventsId: oc
    .route({
      method: 'GET',
      path: '/api/events/{id}',
      tags: ['Event'],
      summary: 'get event',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        external_id: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExpectedPaymentSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(ExpectedPaymentSchema),
  deleteApiExpectedPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/expected_payments/{id}',
      tags: ['ExpectedPayment'],
      summary: 'delete expected payment',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_id: z.string().exactOptional(),
        party_name: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExternalAccountSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
  patchApiExternalAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/api/external_accounts/{id}',
      tags: ['ExternalAccount'],
      summary: 'update external account',
      successDescription: 'successful',
    })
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
      z.object({
        id: z.uuid(),
        amounts: z
          .array(z.int())
          .max(2)
          .meta({ examples: [[2, 4]] })
          .exactOptional(),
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
      z.object({
        id: z.uuid(),
        currency: CurrencySchema.exactOptional(),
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
    .output(z.xor([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema])),
  getApiForeignExchangeQuotes: oc
    .route({
      method: 'GET',
      path: '/api/foreign_exchange_quotes',
      tags: ['ForeignExchangeQuote'],
      summary: 'list foreign_exchange_quotes',
      successDescription: 'successful',
    })
    .input(
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        base_currency: z.string().exactOptional(),
        effective_at_end: z.iso.date().exactOptional(),
        effective_at_start: z.iso.date().exactOptional(),
        expires_at: z.iso.datetime({ offset: true }).exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        target_currency: z.string().exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ForeignExchangeQuoteSchema)),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['active', 'resolved']).nullable().exactOptional(),
        target_id: z.uuid().nullable().exactOptional(),
        target_type: z.literal('payment_order').nullable().exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(HoldSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date_end: z.iso.date().exactOptional(),
        as_of_date_start: z.iso.date().exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(IncomingPaymentDetailSchema)),
  getApiIncomingPaymentDetailsId: oc
    .route({
      method: 'GET',
      path: '/api/incoming_payment_details/{id}',
      tags: ['IncomingPaymentDetail'],
      summary: 'get incoming payment detail',
      description: 'Get an existing Incoming Payment Detail.',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() }))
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['active', 'pending_activation', 'suspended', 'pending_closure', 'closed'])
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InternalAccountSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        internal_account_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date: z.iso.date().exactOptional(),
        balance_report_type: z
          .enum(['intraday', 'other', 'previous_day', 'real_time'])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(BalanceReportSchema)),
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
      z.object({ id: z.union([z.uuid(), z.literal('latest')]), internal_account_id: z.uuid() }),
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
    .input(z.object({ id: z.uuid(), internal_account_id: z.uuid() })),
  getApiInvoices: oc
    .route({
      method: 'GET',
      path: '/api/invoices',
      tags: ['Invoice'],
      summary: 'list invoices',
      successDescription: 'successful',
    })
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided'])
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InvoiceSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
        currency: CurrencySchema.exactOptional(),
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
    .input(z.object({ id: z.string(), payment_order_id: z.string() })),
  getApiInvoicesInvoiceIdInvoiceLineItems: oc
    .route({
      method: 'GET',
      path: '/api/invoices/{invoice_id}/invoice_line_items',
      tags: ['InvoiceLineItem'],
      summary: 'list invoice_line_items',
      successDescription: 'successful',
    })
    .input(
      z.object({
        invoice_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InvoiceLineItemSchema)),
  postApiInvoicesInvoiceIdInvoiceLineItems: oc
    .route({
      method: 'POST',
      path: '/api/invoices/{invoice_id}/invoice_line_items',
      tags: ['InvoiceLineItem'],
      summary: 'create invoice_line_item',
      successDescription: 'successful',
    })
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
    .output(InvoiceLineItemSchema),
  getApiInvoicesInvoiceIdInvoiceLineItemsId: oc
    .route({
      method: 'GET',
      path: '/api/invoices/{invoice_id}/invoice_line_items/{id}',
      tags: ['InvoiceLineItem'],
      summary: 'get invoice_line_item',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid(), invoice_id: z.uuid() }))
    .output(InvoiceLineItemSchema),
  deleteApiInvoicesInvoiceIdInvoiceLineItemsId: oc
    .route({
      method: 'DELETE',
      path: '/api/invoices/{invoice_id}/invoice_line_items/{id}',
      tags: ['InvoiceLineItem'],
      summary: 'delete invoice_line_item',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid(), invoice_id: z.uuid() }))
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
      z.object({
        journal_report_id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() })),
  getApiJournalReports: oc
    .route({
      method: 'GET',
      path: '/api/journal_reports',
      tags: ['JournalReport'],
      summary: 'list journal_reports',
      description: 'Retrieve a list of journal reports',
      successDescription: 'successful - returns list of journal reports',
    })
    .input(z.object({ status: z.enum(['draft', 'published', 'ready']).exactOptional() })),
  getApiJournalReportsId: oc
    .route({
      method: 'GET',
      path: '/api/journal_reports/{id}',
      tags: ['JournalReport'],
      summary: 'show journal_report',
      description: 'Retrieve a specific journal report',
      successDescription: 'successful - returns journal report with empty metadata',
    })
    .input(z.object({ id: z.uuid() })),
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
      z.object({
        id: z.uuid(),
        metadata: z.object({}).exactOptional(),
        status: z.string().exactOptional(),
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
      z.object({
        journal_entry_id: z.uuid().exactOptional(),
        journal_report_id: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        source_id: z.uuid().exactOptional(),
        source_type: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid() })),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountBalanceMonitorSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        balances: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({ effective_at: z.iso.datetime({ offset: true }).exactOptional() }),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        parent_ledger_account_category_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'name[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountCategorySchema)),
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
      z.object({
        id: z.uuid(),
        balances: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              as_of_date: z.iso.date().exactOptional(),
              effective_at: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid(), sub_category_id: z.uuid() })),
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'delete ledger_account_category from ledger_account_category',
      description: 'Delete a ledger account category from a ledger account category.',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid(), sub_category_id: z.uuid() })),
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: oc
    .route({
      method: 'PUT',
      path: '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'add ledger_account to ledger_account_category',
      description: 'Add a ledger account to a ledger account category.',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid(), ledger_account_id: z.uuid() })),
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: oc
    .route({
      method: 'DELETE',
      path: '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
      tags: ['LedgerAccountCategory'],
      summary: 'remove ledger_account from ledger_account_category',
      description: 'Remove a ledger account from a ledger account category.',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid(), ledger_account_id: z.uuid() })),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        settled_ledger_account_id: z.uuid().exactOptional(),
        settlement_entry_direction: z.string().exactOptional(),
        updated_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountSettlementSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        available_balance_amount: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              not_eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        balances: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              as_of_date: z.iso.date().exactOptional(),
              effective_at: z.iso.datetime({ offset: true }).exactOptional(),
              effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
              effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        normal_balance: z.enum(['credit', 'debit']).exactOptional(),
        pending_balance_amount: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              not_eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        posted_balance_amount: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              not_eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'name[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerAccountSchema)),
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
      z.object({
        id: z.string(),
        balances: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              as_of_date: z.iso.date().exactOptional(),
              as_of_lock_version: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              effective_at: z.iso.datetime({ offset: true }).exactOptional(),
              effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
              effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        amount: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.object({
              eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        as_of_lock_version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        effective_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        effective_date: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.date()),
          )
          .exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_account_lock_version: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        ledger_account_payout_id: z.uuid().exactOptional(),
        ledger_account_settlement_id: z.uuid().exactOptional(),
        ledger_account_statement_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        order_by: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              created_at: z.enum(['asc', 'desc']).exactOptional(),
              effective_at: z.enum(['asc', 'desc']).exactOptional(),
            }),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_balances: z.stringbool().exactOptional(),
        show_deleted: z.stringbool().exactOptional(),
        status: z.enum(['pending', 'posted', 'archived']).exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'posted', 'archived'])),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerEntrySchema)),
  getApiLedgerEntriesId: oc
    .route({
      method: 'GET',
      path: '/api/ledger_entries/{id}',
      tags: ['LedgerEntry'],
      summary: 'get ledger_entry',
      description: 'Get details on a single ledger entry.',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid(), show_balances: z.stringbool().exactOptional() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        ledger_account_statement_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerTransactionVersionSchema)),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        amount: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.object({
              eq: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              gte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lt: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
              lte: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        effective_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        effective_date: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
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
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.strictObject({
              created_at: z.enum(['asc', 'desc']).exactOptional(),
              effective_at: z.enum(['asc', 'desc']).exactOptional(),
            }),
          )
          .exactOptional(),
        partially_posts_ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        posted_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        reverses_ledger_transaction_id: z.uuid().exactOptional(),
        status: z
          .union([
            z.enum(['pending', 'posted', 'archived']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['pending', 'posted', 'archived'])),
            ),
          ])
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerTransactionSchema)),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(
              z.string(),
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerTransactionVersionSchema)),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.iso.datetime({ offset: true })),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LedgerSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_type: z.enum(['business', 'individual']).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_deleted: z.string().exactOptional(),
        status: z.enum(['pending', 'draft', 'active', 'suspended', 'denied']).exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LegalEntitySchema)),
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
    .input(z.object({ id: z.string() }))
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        actionable_id: z.uuid().exactOptional(),
        actionable_type: z.string().exactOptional(),
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.object({
              eq: z.iso.datetime({ offset: true }).exactOptional(),
              gt: z.iso.datetime({ offset: true }).exactOptional(),
              gte: z.iso.datetime({ offset: true }).exactOptional(),
              lt: z.iso.datetime({ offset: true }).exactOptional(),
              lte: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PaymentActionSchema)),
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
    .input(z.object({ id: z.string() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        client_token: z.string().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        payment_order_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        receiving_account_id: z.uuid().exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(z.array(PaymentFlowSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(PaymentOrderSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
        currency: CurrencySchema.exactOptional(),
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
      z.object({
        payment_order_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ReversalSchema)),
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
      z.object({
        payment_order_id: z
          .uuid()
          .meta({ description: 'The id of the payment order being reversed.' }),
        ledger_transaction: LedgerTransactionCreateRequestSchema.exactOptional(),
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
    .input(z.object({ payment_order_id: z.uuid(), reversal_id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        reference_number: z.string().exactOptional(),
        referenceable_id: z.uuid().exactOptional(),
        referenceable_type: z
          .enum(['payment_order', 'return', 'reversal', 'incoming_payment_detail', 'transaction'])
          .exactOptional(),
      }),
    )
    .output(z.array(PaymentReferenceObjectSchema)),
  getApiPaymentReferencesId: oc
    .route({
      method: 'GET',
      path: '/api/payment_references/{id}',
      tags: ['PaymentReference'],
      summary: 'get payment_reference',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        returnable_id: z.uuid().exactOptional(),
        returnable_type: z
          .enum(['incoming_payment_detail', 'payment_order', 'return', 'reversal'])
          .exactOptional(),
      }),
    )
    .output(z.array(ReturnSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        id: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.uuid()),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        transaction_id: z.uuid().exactOptional(),
        type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
      }),
    )
    .output(z.array(TransactionLineItemSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(TransactionLineItemSchema),
  deleteApiTransactionLineItemsId: oc
    .route({
      method: 'DELETE',
      path: '/api/transaction_line_items/{id}',
      tags: ['TransactionLineItem'],
      summary: 'delete transaction line item',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() })),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date_end: z.iso.date().exactOptional(),
        as_of_date_start: z.iso.date().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        description: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        payment_type: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        posted: z.stringbool().exactOptional(),
        vendor_id: z.string().exactOptional(),
        virtual_account_id: z.uuid().exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TransactionSchema)),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() })),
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
      z.object({
        transaction_id: z.uuid(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
      }),
    )
    .output(z.array(TransactionLineItemSchema)),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        external_id: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(VirtualAccountSettingSchema)),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_id: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z.record(z.string(), z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(VirtualAccountSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(VirtualAccountSchema),
  deleteApiVirtualAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/api/virtual_accounts/{id}',
      tags: ['VirtualAccount'],
      summary: 'delete virtual_account',
      successDescription: 'successful',
    })
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        account_id: z.uuid(),
        accounts_type: AccountsTypeSchema,
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AccountDetailSchema)),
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
    .input(z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }))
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
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        id: z.uuid(),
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
      z.object({
        account_id: z.uuid(),
        accounts_type: AccountsTypeSchema,
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RoutingDetailSchema)),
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
    .input(z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }))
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
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        id: z.uuid(),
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
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(DocumentSchema)),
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
      z.object({
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(LineItemSchema)),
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
      z.object({
        id: z.uuid(),
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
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
    .output(LineItemSchema),
}
