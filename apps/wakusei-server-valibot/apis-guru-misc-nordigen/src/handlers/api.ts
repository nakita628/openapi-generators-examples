import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A UUID string identifying this account.'),
      ),
      country: v.optional(v.string()),
      date_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A UUID string identifying this account.'),
      ),
    }),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A UUID string identifying this account.'),
      ),
    }),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A UUID string identifying this account.'),
      ),
    }),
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('A UUID string identifying this account.'),
      ),
      date_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV2AgreementsEnduserIdAccept = os
  .route({
    method: 'PUT',
    path: '/api/v2/agreements/enduser/{id}/accept/',
    tags: ['agreements'],
    description: 'Accept an end-user agreement via the API',
    successDescription: 'EUA',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ip_address: v.string(),
      user_agent: v.string(),
    }),
  )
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
  .input(v.object({ country: v.optional(v.string()), payments_enabled: v.optional(v.string()) }))
  .output(v.array(IntegrationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2InstitutionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/institutions/{id}/',
    tags: ['institutions'],
    description: 'Get details about a specific Institution',
    successDescription: 'Retrieve institution by id',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .output(v.array(CreditorAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsCreditors = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/creditors/',
    tags: ['payments'],
    description: 'API endpoints related to creditor accounts.',
  })
  .input(
    v.object({
      account: v.optional(v.string()),
      address_country: v.optional(v.string()),
      agent: v.optional(v.string()),
      currency: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      name: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      type: v.optional(v.string()),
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique entry ID'),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique entry ID'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsFieldsInstitutionId = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/fields/{institution_id}/',
    tags: ['payments'],
    description: 'List minimum required fields for institution',
    successDescription: 'Minimum required fields',
  })
  .input(v.object({ institution_id: v.string() }))
  .output(v.pipe(v.record(v.string(), v.any()), v.description('Unspecified response body')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PaymentsId = os
  .route({
    method: 'GET',
    path: '/api/v2/payments/{id}/',
    tags: ['payments'],
    description: 'Retrieve payment',
    successDescription: 'Retrieve payment information',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique entry ID'),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique entry ID'),
      ),
    }),
  )
  .output(v.pipe(v.record(v.string(), v.any()), v.description('Unspecified response body')))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
