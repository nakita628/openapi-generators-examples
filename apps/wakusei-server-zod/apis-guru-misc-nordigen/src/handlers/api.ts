import { os } from '@orpc/server'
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
} from '../components'

export const getApiV2AccountsPremiumIdTransactions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountsId = os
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
  .output(AccountV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountsIdBalances = os
  .route({
    method: 'GET',
    path: '/api/v2/accounts/{id}/balances/',
    tags: ['accounts'],
    description:
      'Access account balances.\n\nBalances will be returned in Berlin Group PSD2 format.',
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountsIdDetails = os
  .route({
    method: 'GET',
    path: '/api/v2/accounts/{id}/details/',
    tags: ['accounts'],
    description:
      'Access account details.\n\nAccount details will be returned in Berlin Group PSD2 format.',
  })
  .input(
    z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AccountsIdTransactions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgreementsEnduser = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(PaginatedEndUserAgreementListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2AgreementsEnduser = os
  .route({
    method: 'POST',
    path: '/api/v2/agreements/enduser/',
    tags: ['agreements'],
    description: 'Create an end user agreement',
    successStatus: 201,
    successDescription: 'Create enduser agreement',
  })
  .input(EndUserAgreementRequestSchema)
  .output(EndUserAgreementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AgreementsEnduserId = os
  .route({
    method: 'GET',
    path: '/api/v2/agreements/enduser/{id}/',
    tags: ['agreements'],
    description: 'Retrieve end user agreement by ID',
    successDescription: 'Retrieve end user agreement by ID',
  })
  .input(z.object({ id: z.uuid() }))
  .output(EndUserAgreementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2AgreementsEnduserId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/agreements/enduser/{id}/',
    tags: ['agreements'],
    description: 'Delete an end user agreement',
    successStatus: 204,
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AgreementsEnduserIdAccept = os
  .route({
    method: 'PUT',
    path: '/api/v2/agreements/enduser/{id}/accept/',
    tags: ['agreements'],
    description: 'Accept an end-user agreement via the API',
    successDescription: 'EUA',
  })
  .input(z.object({ id: z.uuid(), ip_address: z.string(), user_agent: z.string() }))
  .output(EndUserAgreementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Institutions = os
  .route({
    method: 'GET',
    path: '/api/v2/institutions/',
    tags: ['institutions'],
    description: 'List all available institutions',
    successDescription: 'list of supported Institutions in the country',
  })
  .input(
    z.object({ country: z.string().exactOptional(), payments_enabled: z.string().exactOptional() }),
  )
  .output(z.array(IntegrationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2InstitutionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/institutions/{id}/',
    tags: ['institutions'],
    description: 'Get details about a specific Institution',
    successDescription: 'Retrieve institution by id',
  })
  .input(z.object({ id: z.string() }))
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Payments = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(PaginatedPaymentReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Payments = os
  .route({
    method: 'POST',
    path: '/api/v2/payments/',
    tags: ['payments'],
    description: 'Create payment',
    successStatus: 201,
    successDescription: 'Create payment',
  })
  .input(PaymentWriteRequestSchema)
  .output(PaymentWriteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsAccount = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/account/',
    tags: ['payments'],
    description: 'Retrieve all payment creditor accounts',
    successDescription: 'Retrieve all payment creditor accounts',
  })
  .output(z.array(CreditorAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsCreditors = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(PaginatedCreditorAccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2PaymentsCreditors = os
  .route({
    method: 'POST',
    path: '/api/v2/payments/creditors/',
    tags: ['payments'],
    description: 'API endpoints related to creditor accounts.',
    successStatus: 201,
  })
  .input(CreditorAccountWriteRequestSchema)
  .output(CreditorAccountWriteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsCreditorsId = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/creditors/{id}/',
    tags: ['payments'],
    description: 'API endpoints related to creditor accounts.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
  .output(CreditorAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PaymentsCreditorsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/payments/creditors/{id}/',
    tags: ['payments'],
    description: 'API endpoints related to creditor accounts.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsFieldsInstitutionId = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/fields/{institution_id}/',
    tags: ['payments'],
    description: 'List minimum required fields for institution',
    successDescription: 'Minimum required fields',
  })
  .input(z.object({ institution_id: z.string() }))
  .output(z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsId = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/{id}/',
    tags: ['payments'],
    description: 'Retrieve payment',
    successDescription: 'Retrieve payment information',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
  .output(PaymentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2PaymentsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/payments/{id}/',
    tags: ['payments'],
    description: 'Delete periodic payment',
    successDescription: 'Payment deleted',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
  .output(z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Requisitions = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(PaginatedRequisitionV2ListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Requisitions = os
  .route({
    method: 'POST',
    path: '/api/v2/requisitions/',
    tags: ['requisitions'],
    description: 'Create a new requisition',
    successStatus: 201,
    successDescription: 'Requisition has been successfully created',
  })
  .input(RequisitionV2RequestSchema)
  .output(SpectacularRequisitionV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RequisitionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/requisitions/{id}/',
    tags: ['requisitions'],
    description: 'Retrieve a requisition by ID',
    successDescription: 'Get requisition by ID',
  })
  .input(z.object({ id: z.uuid() }))
  .output(RequisitionV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV2RequisitionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v2/requisitions/{id}/',
    tags: ['requisitions'],
    description: 'Delete requisition and its end user agreement',
    successStatus: 204,
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TokenNew = os
  .route({
    method: 'POST',
    path: '/api/v2/token/new/',
    tags: ['token'],
    description: 'Obtain JWT pair',
    successDescription: 'Obtain JWT response.',
  })
  .input(JWTObtainPairRequestSchema)
  .output(SpectacularJWTObtainSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2TokenRefresh = os
  .route({
    method: 'POST',
    path: '/api/v2/token/refresh/',
    tags: ['token'],
    description: 'Refresh access token',
    successDescription: 'Refresh access token.',
  })
  .input(JWTRefreshRequestSchema)
  .output(SpectacularJWTRefreshSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
