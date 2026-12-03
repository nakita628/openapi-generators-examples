import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ChallengeV4Schema,
  CompanyV4Schema,
  CreatePayeesCSVResponseV4Schema,
  CreatePayeesRequestV4Schema,
  GetFundingsResponseSchema,
  GetPaymentsForPayoutResponseV4Schema,
  GetPayoutStatisticsSchema,
  GetPayoutsResponseSchema,
  IndividualV4Schema,
  InvitationStatusV4Schema,
  ListPaymentsResponseV4Schema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV4Schema,
  PagedPayeeResponseV4Schema,
  PayeeAddressV4Schema,
  PayeeDeltaResponseV4Schema,
  PayeeDetailResponseV4Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PaymentDeltaResponseSchema,
  PaymentResponseV4Schema,
  QueryBatchResponseV4Schema,
  WatchlistStatusV3Schema,
} from '../components'

export const getV4Payees = os
  .route({
    method: 'GET',
    path: '/v4/payees',
    tags: ['Payees'],
    summary: 'List Payees',
    description: 'Get a paginated response listing the payees for a payor.',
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
      ofacStatus: v.optional(OfacStatusV4Schema),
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
  .output(PagedPayeeResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV4Payees = os
  .route({
    method: 'POST',
    path: '/v4/payees',
    tags: ['Payee Invitation'],
    summary: 'Initiate Payee Creation',
    description:
      '<p>Initiate the process of creating 1 to 2000 payees in a batch</p>\n<p>Use the batchId in the response to query for status.</p>\n<p>In addition to standard semantic validations, a 400 will also result if: </p>\n<ul>\n<li>there is a duplicate remote id within the batch</li>\n<li>there is a duplicate email within the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch).</li>\n</ul>\n<p>The validation at this stage is intra-batch only.</p>\n<p>Validation against payees who have already been invited occurs subsequently during processing of the batch.</p>\n',
    successStatus: 201,
    successDescription: 'HTTP Created. Body created only on CSV requests',
  })
  .input(CreatePayeesRequestV4Schema)
  .output(CreatePayeesCSVResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PayeesBatchBatchId = os
  .route({
    method: 'GET',
    path: '/v4/payees/batch/{batchId}',
    tags: ['Payee Invitation'],
    summary: 'Query Batch Status',
    description:
      'Fetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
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
  .output(QueryBatchResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PayeesDeltas = os
  .route({
    method: 'GET',
    path: '/v4/payees/deltas',
    tags: ['Payees'],
    summary: 'List Payee Changes',
    description:
      'Get a paginated response listing payee changes (updated since a particular time) to a limited set of fields:\n- dbaName\n- displayName\n- email\n- onboardedStatus\n- payeeCountry\n- payeeId\n- remoteId\n',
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
  .output(PayeeDeltaResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PayeesPayorsPayorIdInvitationStatus = os
  .route({
    method: 'GET',
    path: '/v4/payees/payors/{payorId}/invitationStatus',
    tags: ['Payee Invitation'],
    summary: 'Get Payee Invitation Status',
    description:
      'Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.\n',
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
  .output(PagedPayeeInvitationStatusResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PayeesPayeeId = os
  .route({
    method: 'GET',
    path: '/v4/payees/{payeeId}',
    tags: ['Payees'],
    summary: 'Get Payee by Id',
    description: 'Get Payee by Id',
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
  .output(PayeeDetailResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV4PayeesPayeeId = os
  .route({
    method: 'DELETE',
    path: '/v4/payees/{payeeId}',
    tags: ['Payees'],
    summary: 'Delete Payee by Id',
    description:
      '<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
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

export const postV4PayeesPayeeIdInvite = os
  .route({
    method: 'POST',
    path: '/v4/payees/{payeeId}/invite',
    tags: ['Payee Invitation'],
    summary: 'Resend Payee Invite',
    description:
      '<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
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

export const postV4PayeesPayeeIdPayeeDetailsUpdate = os
  .route({
    method: 'POST',
    path: '/v4/payees/{payeeId}/payeeDetailsUpdate',
    tags: ['Payees'],
    summary: 'Update Payee Details',
    description:
      '<p>Update payee details for the given Payee Id.</p>\n<p>Payors may only update the payee details if the payee has not yet onboarded</p>\n',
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
      address: v.optional(PayeeAddressV4Schema),
      challenge: v.optional(ChallengeV4Schema),
      company: v.optional(CompanyV4Schema),
      contactSmsNumber: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\+[1-9]\d{1,14}$/)),
          v.description(
            'The phone number of a device that the payee wishes to receive sms messages on\n',
          ),
          v.metadata({ examples: ['11235555555'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.metadata({ examples: ['bob@example.com'] }),
        ),
      ),
      individual: v.optional(IndividualV4Schema),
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

export const postV4PayeesPayeeIdRemoteIdUpdate = os
  .route({
    method: 'POST',
    path: '/v4/payees/{payeeId}/remoteIdUpdate',
    tags: ['Payees'],
    summary: 'Update Payee Remote Id',
    description: '<p>Update the remote Id for the given Payee Id.</p>\n',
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

export const getV4PaymentauditFundings = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/fundings',
    tags: ['Payment Audit Service'],
    summary: 'Get Fundings for Payor',
    description: '<p>Get a list of Fundings for a payor.</p>\n',
    successDescription: 'Get Fundings normal response',
  })
  .input(
    v.object({
      payorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      sourceAccountName: v.optional(v.string()),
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
  .output(GetFundingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentauditPayments = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/payments',
    tags: ['Payment Audit Service'],
    summary: 'Get List of Payments',
    description: 'Get payments for the given payor Id',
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
      remoteSystemId: v.optional(v.string()),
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
      transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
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
      railsId: v.optional(v.string()),
      scheduledForDateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduledForDateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
      postInstructFxStatus: v.optional(
        v.picklist([
          'ANY',
          'INITIATED',
          'CANCELLED',
          'EXECUTED',
          'COMPLETED',
          'RETURNED',
          'RESUBMITTED',
          'REFUNDED',
        ]),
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
  .output(ListPaymentsResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentauditPaymentsPaymentId = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/payments/{paymentId}',
    tags: ['Payment Audit Service'],
    summary: 'Get Payment',
    description: 'Get the payment with the given id. This contains the payment history.\n',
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
  .output(PaymentResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentauditPayoutStatistics = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/payoutStatistics',
    tags: ['Payment Audit Service'],
    summary: 'Get Payout Statistics',
    description: '<p>Get payout statistics for a payor.</p>\n',
    successDescription: 'Payout Statistics response',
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
    }),
  )
  .output(GetPayoutStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentauditPayouts = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/payouts',
    tags: ['Payment Audit Service'],
    summary: 'Get Payouts for Payor',
    description: 'Get List of payouts for payor\n',
    successDescription: 'Payor data found',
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
      fromPayorName: v.optional(v.string()),
      scheduledForDateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduledForDateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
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
  .output(GetPayoutsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentauditPayoutsPayoutId = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/payouts/{payoutId}',
    tags: ['Payment Audit Service'],
    summary: 'Get Payments for Payout',
    description: 'Get List of payments for Payout, allowing for RETURNED status\n',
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
      remoteSystemId: v.optional(v.string()),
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
      transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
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
  .output(GetPaymentsForPayoutResponseV4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentauditTransactions = os
  .route({
    method: 'GET',
    path: '/v4/paymentaudit/transactions',
    tags: ['Payment Audit Service'],
    summary: 'Export Transactions',
    description:
      'Download a CSV file containing payments in a date range. Uses Transfer-Encoding - chunked to stream to the client. Date range is inclusive of both the start and end dates.',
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
      include: v.optional(v.picklist(['payorOnly', 'payorAndDescendants'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV4PaymentsDeltas = os
  .route({
    method: 'GET',
    path: '/v4/payments/deltas',
    tags: ['Payment Audit Service'],
    summary: 'List Payment Changes',
    description: 'Get a paginated response listing payment changes.',
    successDescription: 'Details of Payment Changes',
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
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(PaymentDeltaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
