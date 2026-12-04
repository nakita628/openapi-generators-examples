import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
        country: z.string().exactOptional(),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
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
    .input(
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    )
    .output(AccountV2Schema),
  getApiV2AccountsIdBalances: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/balances/',
      tags: ['accounts'],
      description:
        'Access account balances.\n\nBalances will be returned in Berlin Group PSD2 format.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
  getApiV2AccountsIdDetails: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/details/',
      tags: ['accounts'],
      description:
        'Access account details.\n\nAccount details will be returned in Berlin Group PSD2 format.',
    })
    .input(
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    ),
  getApiV2AccountsIdTransactions: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{id}/transactions/',
      tags: ['accounts'],
      description:
        'Access account transactions.\n\nTransactions will be returned in Berlin Group PSD2 format.',
    })
    .input(
      z.object({
        id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(EndUserAgreementSchema),
  deleteApiV2AgreementsEnduserId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/agreements/enduser/{id}/',
      tags: ['agreements'],
      description: 'Delete an end user agreement',
      successStatus: 204,
    })
    .input(z.object({ id: z.uuid() })),
  putApiV2AgreementsEnduserIdAccept: oc
    .route({
      method: 'PUT',
      path: '/api/v2/agreements/enduser/{id}/accept/',
      tags: ['agreements'],
      description: 'Accept an end-user agreement via the API',
      successDescription: 'EUA',
    })
    .input(z.object({ id: z.uuid(), ip_address: z.string(), user_agent: z.string() }))
    .output(EndUserAgreementSchema),
  getApiV2Institutions: oc
    .route({
      method: 'GET',
      path: '/api/v2/institutions/',
      tags: ['institutions'],
      description: 'List all available institutions',
      successDescription: 'list of supported Institutions in the country',
    })
    .input(
      z.object({
        country: z.string().exactOptional(),
        payments_enabled: z.string().exactOptional(),
      }),
    )
    .output(z.array(IntegrationSchema)),
  getApiV2InstitutionsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/institutions/{id}/',
      tags: ['institutions'],
      description: 'Get details about a specific Institution',
      successDescription: 'Retrieve institution by id',
    })
    .input(z.object({ id: z.string() }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .output(z.array(CreditorAccountSchema)),
  getApiV2PaymentsCreditors: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/creditors/',
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
    })
    .input(
      z.object({
        account: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        currency: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        name: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        type: z.string().exactOptional(),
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
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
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
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) })),
  getApiV2PaymentsFieldsInstitutionId: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/fields/{institution_id}/',
      tags: ['payments'],
      description: 'List minimum required fields for institution',
      successDescription: 'Minimum required fields',
    })
    .input(z.object({ institution_id: z.string() }))
    .output(z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' })),
  getApiV2PaymentsId: oc
    .route({
      method: 'GET',
      path: '/api/v2/payments/{id}/',
      tags: ['payments'],
      description: 'Retrieve payment',
      successDescription: 'Retrieve payment information',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
    .output(PaymentReadSchema),
  deleteApiV2PaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/payments/{id}/',
      tags: ['payments'],
      description: 'Delete periodic payment',
      successDescription: 'Payment deleted',
    })
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
    .output(z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' })),
  getApiV2Requisitions: oc
    .route({
      method: 'GET',
      path: '/api/v2/requisitions/',
      tags: ['requisitions'],
      description: 'Retrieve all requisitions belonging to the company',
      successDescription: 'Retrieve all requisitions',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(RequisitionV2Schema),
  deleteApiV2RequisitionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v2/requisitions/{id}/',
      tags: ['requisitions'],
      description: 'Delete requisition and its end user agreement',
      successStatus: 204,
    })
    .input(z.object({ id: z.uuid() })),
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
