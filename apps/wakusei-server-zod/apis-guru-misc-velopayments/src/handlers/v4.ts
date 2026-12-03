import { os } from '@orpc/server'
import * as z from 'zod'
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
      ofacStatus: OfacStatusV4Schema.exactOptional(),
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
  .input(z.object({ batchId: z.uuid() }))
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      sensitive: z.stringbool().exactOptional(),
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
    z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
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
    z.object({
      payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
      address: PayeeAddressV4Schema.exactOptional(),
      challenge: ChallengeV4Schema.exactOptional(),
      company: CompanyV4Schema.exactOptional(),
      contactSmsNumber: z
        .string()
        .regex(/^\+[1-9]\d{1,14}$/)
        .meta({
          description:
            'The phone number of a device that the payee wishes to receive sms messages on\n',
          examples: ['11235555555'],
        })
        .exactOptional(),
      email: z
        .email()
        .nullable()
        .meta({ examples: ['bob@example.com'] })
        .exactOptional(),
      individual: IndividualV4Schema.exactOptional(),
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
    z.object({
      payorId: z.uuid(),
      sourceAccountName: z.string().exactOptional(),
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
    z.object({
      payeeId: z.uuid().exactOptional(),
      payorId: z.uuid().exactOptional(),
      payorName: z.string().exactOptional(),
      remoteId: z.string().exactOptional(),
      remoteSystemId: z.string().exactOptional(),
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
      transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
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
      railsId: z.string().exactOptional(),
      scheduledForDateFrom: z.iso.date().exactOptional(),
      scheduledForDateTo: z.iso.date().exactOptional(),
      scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
      postInstructFxStatus: z
        .enum([
          'ANY',
          'INITIATED',
          'CANCELLED',
          'EXECUTED',
          'COMPLETED',
          'RETURNED',
          'RESUBMITTED',
          'REFUNDED',
        ])
        .exactOptional(),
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
  .input(z.object({ paymentId: z.uuid(), sensitive: z.stringbool().exactOptional() }))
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
  .input(z.object({ payorId: z.uuid().exactOptional() }))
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
    z.object({
      payorId: z.uuid().exactOptional(),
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
      fromPayorName: z.string().exactOptional(),
      scheduledForDateFrom: z.iso.date().exactOptional(),
      scheduledForDateTo: z.iso.date().exactOptional(),
      scheduleStatus: z.enum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']).exactOptional(),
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
    z.object({
      payoutId: z.uuid(),
      remoteId: z.string().exactOptional(),
      remoteSystemId: z.string().exactOptional(),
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
      transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']).exactOptional(),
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
    z.object({
      payorId: z.uuid().exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
      include: z.enum(['payorOnly', 'payorAndDescendants']).exactOptional(),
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
    z.object({
      payorId: z.uuid(),
      updatedSince: z.iso.datetime({ offset: true }),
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
          z.int32().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(PaymentDeltaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
