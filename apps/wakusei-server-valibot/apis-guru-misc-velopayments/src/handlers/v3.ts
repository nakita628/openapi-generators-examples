import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChallengeV3Schema,
  CompanyV3Schema,
  CreatePayeesCSVResponseV3Schema,
  CreatePayeesRequestV3Schema,
  CreatePayoutRequestV3Schema,
  GetPaymentsForPayoutResponseV3Schema,
  GetPayoutsResponseV3Schema,
  IndividualV3Schema,
  InvitationStatusV4Schema,
  ListPaymentsResponseV3Schema,
  ListSourceAccountResponseV3Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV3Schema,
  PagedPayeeResponseV3Schema,
  PagedPaymentsResponseV3Schema,
  PayeeAddressV3Schema,
  PayeeDeltaResponseV3Schema,
  PayeeDetailResponseV3Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PaymentResponseV3Schema,
  PayoutSummaryResponseV3Schema,
  QueryBatchResponseV3Schema,
  QuoteResponseV3Schema,
  SourceAccountResponseV3Schema,
  SourceAccountTypeV3Schema,
  WatchlistStatusV3Schema,
} from '../components'

export const getV3Payees = os
  .route({
    method: 'GET',
    path: '/v3/payees',
    tags: ['Payees'],
    summary: 'List Payees',
    description:
      '<p>Use v4 instead</p>\nGet a paginated response listing the payees for a payor.\n',
    deprecated: true,
    successDescription: 'Details of Payee',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      watchlistStatus: v.optional(WatchlistStatusV3Schema),
      disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      onboardedStatus: v.optional(OnboardedStatusV4Schema),
      email: v.optional(
        v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
      ),
      displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bob Smith'] }))),
      remoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['remoteId123'] }))),
      payeeType: v.optional(PayeeType2Schema),
      payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ examples: [25], default: 25 }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'displayName:asc'),
          v.metadata({ examples: ['displayName:asc'] }),
        ),
      ),
    }),
  )
  .output(PagedPayeeResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3Payees = os
  .route({
    method: 'POST',
    path: '/v3/payees',
    tags: ['Payee Invitation'],
    summary: 'Initiate Payee Creation',
    description:
      '<p>Use v4 instead</p>\nInitiate the process of creating 1 to 2000 payees in a batch Use the response location header to query\nfor status (201 - Created, 400 - invalid request body. In addition to standard semantic validations, a\n400 will also result if there is a duplicate remote id within the batch / if there is a duplicate email\nwithin the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch). The validation at this stage is intra-batch only.\nValidation against payees who have already been invited occurs subsequently during processing of the batch.\n',
    deprecated: true,
    successStatus: 201,
    successDescription: 'HTTP Created. Body created only on CSV requests',
  })
  .input(CreatePayeesRequestV3Schema)
  .output(CreatePayeesCSVResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PayeesBatchBatchId = os
  .route({
    method: 'GET',
    path: '/v3/payees/batch/{batchId}',
    tags: ['Payee Invitation'],
    summary: 'Query Batch Status',
    description:
      '<p>Use v4 instead</p>\nFetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
    deprecated: true,
    successDescription: 'Get Batch Status',
  })
  .input(
    v.object({
      batchId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(QueryBatchResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PayeesDeltas = os
  .route({
    method: 'GET',
    path: '/v3/payees/deltas',
    tags: ['Payees'],
    summary: 'List Payee Changes',
    description: '<p>Use v4 instead</p>\n<p>Get a paginated response listing payee changes.</p>\n',
    deprecated: true,
    successDescription: 'Details of Payee Changes',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      updatedSince: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ examples: [100], default: 100 }),
        ),
      ),
    }),
  )
  .output(PayeeDeltaResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PayeesPayorsPayorIdInvitationStatus = os
  .route({
    method: 'GET',
    path: '/v3/payees/payors/{payorId}/invitationStatus',
    tags: ['Payee Invitation'],
    summary: 'Get Payee Invitation Status',
    description:
      '<p>Use v4 instead</p>\n<p>Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.</p>\n',
    deprecated: true,
    successDescription:
      'Get Payees with Invitaion status - filters of payeeId and invitationStatus',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      ),
      payeeId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      ),
      invitationStatus: v.optional(InvitationStatusV4Schema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ examples: [25], default: 25 }),
        ),
      ),
    }),
  )
  .output(PagedPayeeInvitationStatusResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PayeesPayeeId = os
  .route({
    method: 'GET',
    path: '/v3/payees/{payeeId}',
    tags: ['Payees'],
    summary: 'Get Payee by Id',
    description: '<p>Use v4 instead</p>\n<p>Get Payee by Id</p>\n',
    deprecated: true,
    successDescription: 'Success response, request completed okay',
  })
  .input(
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
      sensitive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PayeeDetailResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3PayeesPayeeId = os
  .route({
    method: 'DELETE',
    path: '/v3/payees/{payeeId}',
    tags: ['Payees'],
    summary: 'Delete Payee by Id',
    description:
      '<p>Use v4 instead</p>\n<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'No content. Payee Id accepted for deletion.',
  })
  .input(
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3PayeesPayeeIdInvite = os
  .route({
    method: 'POST',
    path: '/v3/payees/{payeeId}/invite',
    tags: ['Payee Invitation'],
    summary: 'Resend Payee Invite',
    description:
      '<p>Use v4 instead</p>\n<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
    deprecated: true,
    successDescription: 'the request was accepted',
  })
  .input(
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
      payorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3PayeesPayeeIdPayeeDetailsUpdate = os
  .route({
    method: 'POST',
    path: '/v3/payees/{payeeId}/payeeDetailsUpdate',
    tags: ['Payees'],
    summary: 'Update Payee Details',
    description: '<p>Use v4 instead</p>\n<p>Update payee details for the given Payee Id.<p>\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Request accepted',
  })
  .input(
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
      address: v.optional(PayeeAddressV3Schema),
      challenge: v.optional(ChallengeV3Schema),
      company: v.optional(CompanyV3Schema),
      email: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.metadata({ examples: ['bob@example.com'] }),
        ),
      ),
      individual: v.optional(IndividualV3Schema),
      language: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
          ),
          v.metadata({ examples: ['en-US'] }),
        ),
      ),
      payeeType: v.optional(PayeeTypeEnumSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3PayeesPayeeIdRemoteIdUpdate = os
  .route({
    method: 'POST',
    path: '/v3/payees/{payeeId}/remoteIdUpdate',
    tags: ['Payees'],
    summary: 'Update Payee Remote Id',
    description: '<p>Use v4 instead</p>\n<p>Update the remote Id for the given Payee Id.</p>\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Accepted, No Content',
  })
  .input(
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      ),
      payorId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      ),
      remoteId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.metadata({ examples: ['remoteId123'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PaymentauditPayments = os
  .route({
    method: 'GET',
    path: '/v3/paymentaudit/payments',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V3 Get List of Payments',
    description: 'Deprecated (use /v4/paymentaudit/payments instead)',
    deprecated: true,
    successDescription: 'Paginated list of payments',
  })
  .input(
    v.object({
      payeeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      payorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      payorName: v.optional(v.string()),
      remoteId: v.optional(v.string()),
      status: v.optional(
        v.picklist([
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ]),
      ),
      sourceAccountName: v.optional(v.string()),
      sourceAmountFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sourceAmountTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sourceCurrency: v.optional(v.string()),
      paymentAmountFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      paymentAmountTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      paymentCurrency: v.optional(v.string()),
      submittedDateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      paymentMemo: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort: v.optional(v.string()),
      sensitive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListPaymentsResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PaymentauditPaymentsPaymentId = os
  .route({
    method: 'GET',
    path: '/v3/paymentaudit/payments/{paymentId}',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V3 Get Payment',
    description: 'Deprecated (use /v4/paymentaudit/payments/<paymentId> instead)',
    deprecated: true,
    successDescription: '200 response, request completed okay',
  })
  .input(
    v.object({
      paymentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      sensitive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PaymentResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PaymentauditPayouts = os
  .route({
    method: 'GET',
    path: '/v3/paymentaudit/payouts',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V3 Get Payouts for Payor',
    description: 'Deprecated (use /v4/paymentaudit/payouts instead)',
    deprecated: true,
    successDescription: 'Payor data found',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payoutMemo: v.optional(v.string()),
      status: v.optional(
        v.picklist([
          'ACCEPTED',
          'REJECTED',
          'SUBMITTED',
          'QUOTED',
          'INSTRUCTED',
          'COMPLETED',
          'INCOMPLETE',
          'CONFIRMED',
          'WITHDRAWN',
        ]),
      ),
      submittedDateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort: v.optional(v.string()),
    }),
  )
  .output(GetPayoutsResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PaymentauditPayoutsPayoutId = os
  .route({
    method: 'GET',
    path: '/v3/paymentaudit/payouts/{payoutId}',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V3 Get Payments for Payout',
    description: 'Deprecated (use /v4/paymentaudit/payouts/<payoutId> instead)',
    deprecated: true,
    successDescription: '200 response, data found okay',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      remoteId: v.optional(v.string()),
      status: v.optional(
        v.picklist([
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ]),
      ),
      sourceAmountFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sourceAmountTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      paymentAmountFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      paymentAmountTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      submittedDateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      submittedDateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort: v.optional(v.string()),
      sensitive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(GetPaymentsForPayoutResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PaymentauditTransactions = os
  .route({
    method: 'GET',
    path: '/v3/paymentaudit/transactions',
    tags: ['Payment Audit Service (Deprecated)'],
    summary: 'V3 Export Transactions',
    description: 'Deprecated (use /v4/paymentaudit/transactions instead)',
    deprecated: true,
    successDescription: 'Export Transactions response',
  })
  .input(
    v.object({
      payorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      startDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: v.optional(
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

export const postV3Payouts = os
  .route({
    method: 'POST',
    path: '/v3/payouts',
    tags: ['Payouts'],
    summary: 'Submit Payout',
    description:
      "<p>Create a new payout and return a location header with a link to the payout</p>\n<p>Basic validation of the payout is performed before returning but more comprehensive validation is done asynchronously</p>\n<p>The results can be obtained by issuing a HTTP GET to the URL returned in the location header</p>\n<p>**NOTE:** amount values in payments must be in 'minor units' format. E.g. cents for USD, pence for GBP etc with no decimal places</p>\n",
    successStatus: 202,
    successDescription: 'Successful submission of the payout',
  })
  .input(CreatePayoutRequestV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PayoutsPayoutId = os
  .route({
    method: 'GET',
    path: '/v3/payouts/{payoutId}',
    tags: ['Payouts'],
    summary: 'Get Payout Summary',
    description: 'Get payout summary - returns the current state of the payout.',
    successDescription: 'Details of Payout',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayoutSummaryResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3PayoutsPayoutId = os
  .route({
    method: 'POST',
    path: '/v3/payouts/{payoutId}',
    tags: ['Payouts'],
    summary: 'Instruct Payout',
    description: 'Instruct a payout to be made for the specified payoutId.',
    successStatus: 202,
    successDescription: 'HTTP 202 Accepted',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fxRateDegredationThresholdPercentage: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Halt instruction if the FX rates have become worse since the last quote'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3PayoutsPayoutId = os
  .route({
    method: 'DELETE',
    path: '/v3/payouts/{payoutId}',
    tags: ['Payouts'],
    summary: 'Withdraw Payout',
    description:
      'Withdraw Payout will remove the payout details from the rails but the payout will still be accessible in payout service in WITHDRAWN status.',
    successStatus: 202,
    successDescription: 'HTTP 202 Accepted',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3PayoutsPayoutIdPayments = os
  .route({
    method: 'GET',
    path: '/v3/payouts/{payoutId}/payments',
    tags: ['Payouts'],
    summary: 'Retrieve payments for a payout',
    description: 'Retrieve payments for a payout',
    successDescription: 'Payments for payout',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.optional(v.picklist(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE'])),
      remoteId: v.optional(v.string()),
      payorPaymentId: v.optional(v.string()),
      sourceAccountName: v.optional(v.string()),
      transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
      paymentMemo: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(PagedPaymentsResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3PayoutsPayoutIdQuote = os
  .route({
    method: 'POST',
    path: '/v3/payouts/{payoutId}/quote',
    tags: ['Payouts'],
    summary: 'Create a quote for the payout',
    description: 'Create quote for a payout',
    successDescription: 'Quote for payout',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(QuoteResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3PayoutsPayoutIdSchedule = os
  .route({
    method: 'POST',
    path: '/v3/payouts/{payoutId}/schedule',
    tags: ['Payouts'],
    summary: 'Schedule a payout',
    description:
      '<p>Schedule a payout for auto-instruction in the future\nor update existing payout schedule if the payout has been scheduled before.</p>\n',
    successStatus: 204,
    successDescription: 'Payout is scheduled successfully',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      notificationsEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Flag to indicate whether to receive notifications when scheduled payout is processed',
        ),
      ),
      scheduledFor: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC timestamp for instructing the payout. Format is ISO-8601.'),
        v.metadata({ examples: ['2025-01-01T10:00:00Z'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3PayoutsPayoutIdSchedule = os
  .route({
    method: 'DELETE',
    path: '/v3/payouts/{payoutId}/schedule',
    tags: ['Payouts'],
    summary: 'Deschedule a payout',
    description: 'Remove the schedule for a scheduled payout',
    successStatus: 204,
    successDescription: 'Descheduled payout successfully',
  })
  .input(
    v.object({
      payoutId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SourceAccounts = os
  .route({
    method: 'GET',
    path: '/v3/sourceAccounts',
    tags: ['Source Accounts'],
    summary: 'Get list of source accounts',
    description: 'List source accounts.',
    successDescription: 'List Source Account response',
  })
  .input(
    v.object({
      physicalAccountName: v.optional(v.string()),
      physicalAccountId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      payorId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      fundingAccountId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      includeUserDeleted: v.optional(v.string()),
      type: v.optional(SourceAccountTypeV3Schema),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      sort: v.optional(
        v.optional(
          v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
          'fundingRef:asc',
        ),
      ),
    }),
  )
  .output(ListSourceAccountResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SourceAccountsSourceAccountId = os
  .route({
    method: 'GET',
    path: '/v3/sourceAccounts/{sourceAccountId}',
    tags: ['Source Accounts'],
    summary: 'Get details about given source account.',
    description: 'Get details about given source account.',
    successDescription: 'Source account response',
  })
  .input(
    v.object({
      sourceAccountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(SourceAccountResponseV3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3SourceAccountsSourceAccountId = os
  .route({
    method: 'DELETE',
    path: '/v3/sourceAccounts/{sourceAccountId}',
    tags: ['Funding Manager Private'],
    summary: 'Delete a source account by ID',
    description: 'Mark a source account as deleted by ID',
    successStatus: 204,
    successDescription: 'No Content - Source account is deleted',
  })
  .input(
    v.object({
      sourceAccountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SourceAccountsSourceAccountIdFundingRequest = os
  .route({
    method: 'POST',
    path: '/v3/sourceAccounts/{sourceAccountId}/fundingRequest',
    tags: ['Funding'],
    summary: 'Create Funding Request',
    description:
      '<p>Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo</p>\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(
    v.object({
      sourceAccountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9999999999n),
        ),
        v.description('Amount to fund in minor units'),
      ),
      fundingAccountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The funding account id'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SourceAccountsSourceAccountIdNotifications = os
  .route({
    method: 'POST',
    path: '/v3/sourceAccounts/{sourceAccountId}/notifications',
    tags: ['Source Accounts'],
    summary: 'Set notifications',
    description:
      '<p>Set notifications for a given source account</p>\n<p>If the balance falls below the amount set in the request an email notification will be sent to the email address registered in the payor profile</p>\n',
    successStatus: 204,
    successDescription: 'Request Fulfilled',
  })
  .input(
    v.object({
      sourceAccountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      minimumBalance: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
          v.maxValue(9999999999n),
        ),
        v.description('Amount to set as minimum balance for notifications in minor units'),
        v.metadata({ examples: [10000000] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SourceAccountsSourceAccountIdTransfers = os
  .route({
    method: 'POST',
    path: '/v3/sourceAccounts/{sourceAccountId}/transfers',
    tags: ['Source Accounts'],
    summary: 'Transfer Funds between source accounts',
    description:
      "Transfer funds between source accounts for a Payor. The 'from' source account is identified in the URL, and is the account which will be debited. The 'to' (destination) source account is in the body, and is the account which will be credited. Both source accounts must belong to the same Payor. There must be sufficient balance in the 'from' source account, otherwise the transfer attempt will fail.",
    successStatus: 204,
    successDescription: 'Request Processed',
  })
  .input(
    v.object({
      sourceAccountId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      amount: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9999999999n),
        ),
        v.description('Amount to transfer, in minor units'),
      ),
      currency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
        v.description(
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      toSourceAccountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("The 'to' source account id, which will be credited"),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
