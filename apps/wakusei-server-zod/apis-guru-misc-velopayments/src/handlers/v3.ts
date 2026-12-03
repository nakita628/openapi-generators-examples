import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      payorId: z.uuid(),
      watchlistStatus: WatchlistStatusV3Schema.exactOptional(),
      disabled: z.stringbool().exactOptional(),
      onboardedStatus: OnboardedStatusV4Schema.exactOptional(),
      email: z
        .email()
        .meta({ examples: ['bob@example.com'] })
        .exactOptional(),
      displayName: z
        .string()
        .meta({ examples: ['Bob Smith'] })
        .exactOptional(),
      remoteId: z
        .string()
        .meta({ examples: ['remoteId123'] })
        .exactOptional(),
      payeeType: PayeeType2Schema.exactOptional(),
      payeeCountry: z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(25)
        .meta({ examples: [25] })
        .exactOptional(),
      sort: z
        .string()
        .regex(/[a-zA-Z]+[:desc|:asc]/)
        .default('displayName:asc')
        .meta({ examples: ['displayName:asc'] })
        .exactOptional(),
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
  .input(z.object({ batchId: z.uuid() }))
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
    z.object({
      payorId: z.uuid(),
      updatedSince: z.iso.datetime({ offset: true }),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(100)
        .meta({ examples: [100] })
        .exactOptional(),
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
    z.object({
      payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      payeeId: z
        .uuid()
        .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] })
        .exactOptional(),
      invitationStatus: InvitationStatusV4Schema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(25)
        .meta({ examples: [25] })
        .exactOptional(),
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      sensitive: z.stringbool().exactOptional(),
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
    z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      address: PayeeAddressV3Schema.exactOptional(),
      challenge: ChallengeV3Schema.exactOptional(),
      company: CompanyV3Schema.exactOptional(),
      email: z
        .email()
        .nullable()
        .meta({ examples: ['bob@example.com'] })
        .exactOptional(),
      individual: IndividualV3Schema.exactOptional(),
      language: z
        .string()
        .meta({
          description:
            'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
          examples: ['en-US'],
        })
        .exactOptional(),
      payeeType: PayeeTypeEnumSchema.exactOptional(),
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
      remoteId: z
        .string()
        .min(1)
        .max(100)
        .meta({ examples: ['remoteId123'] }),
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
    z.object({
      payeeId: z.uuid().exactOptional(),
      payorId: z.uuid().exactOptional(),
      payorName: z.string().exactOptional(),
      remoteId: z.string().exactOptional(),
      status: z
        .enum([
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
        ])
        .exactOptional(),
      sourceAccountName: z.string().exactOptional(),
      sourceAmountFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sourceAmountTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sourceCurrency: z.string().exactOptional(),
      paymentAmountFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      paymentAmountTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      paymentCurrency: z.string().exactOptional(),
      submittedDateFrom: z.iso.date().exactOptional(),
      submittedDateTo: z.iso.date().exactOptional(),
      paymentMemo: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      sort: z.string().exactOptional(),
      sensitive: z.stringbool().exactOptional(),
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
  .input(z.object({ paymentId: z.uuid(), sensitive: z.stringbool().exactOptional() }))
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
    z.object({
      payorId: z.uuid(),
      payoutMemo: z.string().exactOptional(),
      status: z
        .enum([
          'ACCEPTED',
          'REJECTED',
          'SUBMITTED',
          'QUOTED',
          'INSTRUCTED',
          'COMPLETED',
          'INCOMPLETE',
          'CONFIRMED',
          'WITHDRAWN',
        ])
        .exactOptional(),
      submittedDateFrom: z.iso.date().exactOptional(),
      submittedDateTo: z.iso.date().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      sort: z.string().exactOptional(),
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
    z.object({
      payoutId: z.uuid(),
      remoteId: z.string().exactOptional(),
      status: z
        .enum([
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
        ])
        .exactOptional(),
      sourceAmountFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sourceAmountTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      paymentAmountFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      paymentAmountTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      submittedDateFrom: z.iso.date().exactOptional(),
      submittedDateTo: z.iso.date().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      sort: z.string().exactOptional(),
      sensitive: z.stringbool().exactOptional(),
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
    z.object({
      payorId: z.uuid().exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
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
  .input(z.object({ payoutId: z.uuid() }))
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
    z.object({
      payoutId: z.uuid(),
      fxRateDegredationThresholdPercentage: z
        .float32()
        .meta({
          description: 'Halt instruction if the FX rates have become worse since the last quote',
        })
        .exactOptional(),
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
  .input(z.object({ payoutId: z.uuid() }))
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
    z.object({
      payoutId: z.uuid(),
      status: z.enum(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']).exactOptional(),
      remoteId: z.string().exactOptional(),
      payorPaymentId: z.string().exactOptional(),
      sourceAccountName: z.string().exactOptional(),
      transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE']).exactOptional(),
      paymentMemo: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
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
  .input(z.object({ payoutId: z.uuid() }))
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
    z.object({
      payoutId: z.uuid(),
      notificationsEnabled: z
        .boolean()
        .meta({
          description:
            'Flag to indicate whether to receive notifications when scheduled payout is processed',
        }),
      scheduledFor: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'UTC timestamp for instructing the payout. Format is ISO-8601.',
          examples: ['2025-01-01T10:00:00Z'],
        }),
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
  .input(z.object({ payoutId: z.uuid() }))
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
    z.object({
      physicalAccountName: z.string().exactOptional(),
      physicalAccountId: z.uuid().exactOptional(),
      payorId: z.uuid().exactOptional(),
      fundingAccountId: z.uuid().exactOptional(),
      includeUserDeleted: z.string().exactOptional(),
      type: SourceAccountTypeV3Schema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      sort: z
        .string()
        .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
        .default('fundingRef:asc')
        .exactOptional(),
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
  .input(z.object({ sourceAccountId: z.uuid() }))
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
  .input(z.object({ sourceAccountId: z.uuid() }))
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
    z.object({
      sourceAccountId: z.uuid(),
      amount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9999999999n))
        .meta({ description: 'Amount to fund in minor units' }),
      fundingAccountId: z.uuid().meta({ description: 'The funding account id' }),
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
    z.object({
      sourceAccountId: z.uuid(),
      minimumBalance: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(9999999999n))
        .meta({
          description: 'Amount to set as minimum balance for notifications in minor units',
          examples: [10000000],
        }),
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
    z.object({
      sourceAccountId: z.uuid(),
      amount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(9999999999n))
        .meta({ description: 'Amount to transfer, in minor units' }),
      currency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .length(3)
        .meta({
          description:
            'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
          examples: ['USD'],
        }),
      toSourceAccountId: z
        .uuid()
        .meta({ description: "The 'to' source account id, which will be credited" }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
