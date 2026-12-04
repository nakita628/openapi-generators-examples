import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountV2Schema,
  CreditorAccountSchema,
  CreditorAccountWriteRequestSchema,
  CreditorAccountWriteSchema,
  EndUserAgreementRequestSchema,
  EndUserAgreementSchema,
  IntegrationSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaginatedCreditorAccountListSchema,
  PaginatedEndUserAgreementListSchema,
  PaginatedPaymentReadListSchema,
  PaginatedRequisitionV2ListSchema,
  PaymentReadSchema,
  PaymentWriteRequestSchema,
  PaymentWriteSchema,
  RequisitionV2RequestSchema,
  RequisitionV2Schema,
  SpectacularJWTObtainSchema,
  SpectacularJWTRefreshSchema,
  SpectacularRequisitionV2Schema,
} from './components'

export const contract = {
  getApiV2AccountsPremiumIdTransactions: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/premium/{id}/transactions/',
      tags: ['premium'],
      description: 'Access account premium transactions.',
      successDescription: 'No response body',
    })
    .input(
      type({
        id: type('string.uuid').describe('A UUID string identifying this account.'),
        'country?': type('string'),
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
  getApiV2AccountsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/',
      tags: ['accounts'],
      description:
        'Access account metadata.\n\nInformation about the account record, such as the processing status and IBAN.\n\nAccount status is recalculated based on the error count in the latest req.',
      successDescription: 'sample account metadata',
    })
    .input(type({ id: type('string.uuid').describe('A UUID string identifying this account.') }))
    .output(AccountV2Schema),
  getApiV2AccountsIdBalances: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/balances/',
      tags: ['accounts'],
      description:
        'Access account balances.\n\nBalances will be returned in Berlin Group PSD2 format.',
    })
    .input(type({ id: type('string.uuid').describe('A UUID string identifying this account.') })),
  getApiV2AccountsIdDetails: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/details/',
      tags: ['accounts'],
      description:
        'Access account details.\n\nAccount details will be returned in Berlin Group PSD2 format.',
    })
    .input(type({ id: type('string.uuid').describe('A UUID string identifying this account.') })),
  getApiV2AccountsIdTransactions: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/transactions/',
      tags: ['accounts'],
      description:
        'Access account transactions.\n\nTransactions will be returned in Berlin Group PSD2 format.',
    })
    .input(
      type({
        id: type('string.uuid').describe('A UUID string identifying this account.'),
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
  getApiV2AgreementsEnduser: oc
    .route({
      method: 'GET',
      path: '/api/v2/agreements/enduser/',
      tags: ['agreements'],
      description: 'Retrieve all end user agreements belonging to the company',
      successDescription: 'Retrieve all end user agreements',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(PaginatedEndUserAgreementListSchema),
  postApiV2AgreementsEnduser: oc
    .route({
      method: 'POST',
      path: '/api/v2/agreements/enduser/',
      tags: ['agreements'],
      description: 'Create an end user agreement',
      successStatus: 201,
      successDescription: 'Create enduser agreement',
    })
    .input(EndUserAgreementRequestSchema)
    .output(EndUserAgreementSchema),
  getApiV2AgreementsEnduserId: oc
    .route({
      method: 'GET',
      path: '/api/v2/agreements/enduser/{id}/',
      tags: ['agreements'],
      description: 'Retrieve end user agreement by ID',
      successDescription: 'Retrieve end user agreement by ID',
    })
    .input(type({ id: type('string.uuid') }))
    .output(EndUserAgreementSchema),
  deleteApiV2AgreementsEnduserId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/agreements/enduser/{id}/',
      tags: ['agreements'],
      description: 'Delete an end user agreement',
      successStatus: 204,
    })
    .input(type({ id: type('string.uuid') })),
  putApiV2AgreementsEnduserIdAccept: oc
    .route({
      method: 'PUT',
      path: '/api/v2/agreements/enduser/{id}/accept/',
      tags: ['agreements'],
      description: 'Accept an end-user agreement via the API',
      successDescription: 'EUA',
    })
    .input(
      type({ id: type('string.uuid'), ip_address: type('string'), user_agent: type('string') }),
    )
    .output(EndUserAgreementSchema),
  getApiV2Institutions: oc
    .route({
      method: 'GET',
      path: '/api/v2/institutions/',
      tags: ['institutions'],
      description: 'List all available institutions',
      successDescription: 'list of supported Institutions in the country',
    })
    .input(type({ 'country?': type('string'), 'payments_enabled?': type('string') }))
    .output(type(IntegrationSchema).array()),
  getApiV2InstitutionsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/institutions/{id}/',
      tags: ['institutions'],
      description: 'Get details about a specific Institution',
      successDescription: 'Retrieve institution by id',
    })
    .input(type({ id: type('string') }))
    .output(IntegrationSchema),
  getApiV2Payments: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/',
      tags: ['payments'],
      description: 'Retrieve all payments belonging to the company',
      successDescription: 'List payments',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(PaginatedPaymentReadListSchema),
  postApiV2Payments: oc
    .route({
      method: 'POST',
      path: '/api/v2/payments/',
      tags: ['payments'],
      description: 'Create payment',
      successStatus: 201,
      successDescription: 'Create payment',
    })
    .input(PaymentWriteRequestSchema)
    .output(PaymentWriteSchema),
  getApiV2PaymentsAccount: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/account/',
      tags: ['payments'],
      description: 'Retrieve all payment creditor accounts',
      successDescription: 'Retrieve all payment creditor accounts',
    })
    .output(type(CreditorAccountSchema).array()),
  getApiV2PaymentsCreditors: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/creditors/',
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
    })
    .input(
      type({
        'account?': type('string'),
        'address_country?': type('string'),
        'agent?': type('string'),
        'currency?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'name?': type('string'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'type?': type('string'),
      }),
    )
    .output(PaginatedCreditorAccountListSchema),
  postApiV2PaymentsCreditors: oc
    .route({
      method: 'POST',
      path: '/api/v2/payments/creditors/',
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
      successStatus: 201,
    })
    .input(CreditorAccountWriteRequestSchema)
    .output(CreditorAccountWriteSchema),
  getApiV2PaymentsCreditorsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/creditors/{id}/',
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
    })
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .output(CreditorAccountSchema),
  deleteApiV2PaymentsCreditorsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/payments/creditors/{id}/',
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid').describe('Unique entry ID') })),
  getApiV2PaymentsFieldsInstitutionId: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/fields/{institution_id}/',
      tags: ['payments'],
      description: 'List minimum required fields for institution',
      successDescription: 'Minimum required fields',
    })
    .input(type({ institution_id: type('string') }))
    .output(type({ '[string]': 'unknown' }).describe('Unspecified response body')),
  getApiV2PaymentsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/{id}/',
      tags: ['payments'],
      description: 'Retrieve payment',
      successDescription: 'Retrieve payment information',
    })
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .output(PaymentReadSchema),
  deleteApiV2PaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/payments/{id}/',
      tags: ['payments'],
      description: 'Delete periodic payment',
      successDescription: 'Payment deleted',
    })
    .input(type({ id: type('string.uuid').describe('Unique entry ID') }))
    .output(type({ '[string]': 'unknown' }).describe('Unspecified response body')),
  getApiV2Requisitions: oc
    .route({
      method: 'GET',
      path: '/api/v2/requisitions/',
      tags: ['requisitions'],
      description: 'Retrieve all requisitions belonging to the company',
      successDescription: 'Retrieve all requisitions',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(PaginatedRequisitionV2ListSchema),
  postApiV2Requisitions: oc
    .route({
      method: 'POST',
      path: '/api/v2/requisitions/',
      tags: ['requisitions'],
      description: 'Create a new requisition',
      successStatus: 201,
      successDescription: 'Requisition has been successfully created',
    })
    .input(RequisitionV2RequestSchema)
    .output(SpectacularRequisitionV2Schema),
  getApiV2RequisitionsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/requisitions/{id}/',
      tags: ['requisitions'],
      description: 'Retrieve a requisition by ID',
      successDescription: 'Get requisition by ID',
    })
    .input(type({ id: type('string.uuid') }))
    .output(RequisitionV2Schema),
  deleteApiV2RequisitionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/requisitions/{id}/',
      tags: ['requisitions'],
      description: 'Delete requisition and its end user agreement',
      successStatus: 204,
    })
    .input(type({ id: type('string.uuid') })),
  postApiV2TokenNew: oc
    .route({
      method: 'POST',
      path: '/api/v2/token/new/',
      tags: ['token'],
      description: 'Obtain JWT pair',
      successDescription: 'Obtain JWT response.',
    })
    .input(JWTObtainPairRequestSchema)
    .output(SpectacularJWTObtainSchema),
  postApiV2TokenRefresh: oc
    .route({
      method: 'POST',
      path: '/api/v2/token/refresh/',
      tags: ['token'],
      description: 'Refresh access token',
      successDescription: 'Refresh access token.',
    })
    .input(JWTRefreshRequestSchema)
    .output(SpectacularJWTRefreshSchema),
}
