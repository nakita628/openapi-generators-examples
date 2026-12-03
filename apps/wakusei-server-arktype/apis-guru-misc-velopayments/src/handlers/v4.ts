import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      payorId: type('string.uuid'),
      'watchlistStatus?': WatchlistStatusV3Schema,
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onboardedStatus?': OnboardedStatusV4Schema,
      'email?': type('string.email'),
      'displayName?': type('string'),
      'remoteId?': type('string'),
      'payeeType?': PayeeType2Schema,
      'payeeCountry?': type('string'),
      'ofacStatus?': OfacStatusV4Schema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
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
  .input(type({ batchId: type('string.uuid') }))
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
    type({
      payorId: type('string.uuid'),
      updatedSince: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      payorId: type('string.uuid'),
      'payeeId?': type('string.uuid'),
      'invitationStatus?': InvitationStatusV4Schema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      payeeId: type('string.uuid'),
      'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ payeeId: type('string.uuid') }))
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
  .input(type({ payeeId: type('string.uuid'), payorId: type('string.uuid') }))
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
    type({
      payeeId: type('string.uuid'),
      'address?': PayeeAddressV4Schema,
      'challenge?': ChallengeV4Schema,
      'company?': CompanyV4Schema,
      'contactSmsNumber?': type('string')
        .and(/^\+[1-9]\d{1,14}$/)
        .describe(
          'The phone number of a device that the payee wishes to receive sms messages on\n',
        ),
      'email?': type('string.email | null'),
      'individual?': IndividualV4Schema,
      'language?': type('string').describe(
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      ),
      'payeeType?': PayeeTypeEnumSchema,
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
    type({
      payeeId: type('string.uuid'),
      payorId: type('string.uuid'),
      remoteId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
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
    type({
      payorId: type('string.uuid'),
      'sourceAccountName?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'sort?': type('string'),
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
    type({
      'payeeId?': type('string.uuid'),
      'payorId?': type('string.uuid'),
      'payorName?': type('string'),
      'remoteId?': type('string'),
      'remoteSystemId?': type('string'),
      'status?': type(
        "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
      ),
      'transmissionType?': type("'ACH' | 'SAME_DAY_ACH' | 'WIRE' | 'LOCAL' | 'GACHO'"),
      'sourceAccountName?': type('string'),
      'sourceAmountFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sourceAmountTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sourceCurrency?': type('string'),
      'paymentAmountFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'paymentAmountTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'paymentCurrency?': type('string'),
      'submittedDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'submittedDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'paymentMemo?': type('string'),
      'railsId?': type('string'),
      'scheduledForDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduledForDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduleStatus?': type("'ANY' | 'SCHEDULED' | 'EXECUTED' | 'FAILED'"),
      'postInstructFxStatus?': type(
        "'ANY' | 'INITIATED' | 'CANCELLED' | 'EXECUTED' | 'COMPLETED' | 'RETURNED' | 'RESUBMITTED' | 'REFUNDED'",
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'sort?': type('string'),
      'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      paymentId: type('string.uuid'),
      'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ 'payorId?': type('string.uuid') }))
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
    type({
      'payorId?': type('string.uuid'),
      'payoutMemo?': type('string'),
      'status?': type(
        "'ACCEPTED' | 'REJECTED' | 'SUBMITTED' | 'QUOTED' | 'INSTRUCTED' | 'COMPLETED' | 'INCOMPLETE' | 'CONFIRMED' | 'WITHDRAWN'",
      ),
      'submittedDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'submittedDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'fromPayorName?': type('string'),
      'scheduledForDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduledForDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduleStatus?': type("'ANY' | 'SCHEDULED' | 'EXECUTED' | 'FAILED'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'sort?': type('string'),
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
    type({
      payoutId: type('string.uuid'),
      'remoteId?': type('string'),
      'remoteSystemId?': type('string'),
      'status?': type(
        "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
      ),
      'sourceAmountFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sourceAmountTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'paymentAmountFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'paymentAmountTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'submittedDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'submittedDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'transmissionType?': type("'ACH' | 'SAME_DAY_ACH' | 'WIRE' | 'LOCAL' | 'GACHO'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'sort?': type('string'),
      'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'payorId?': type('string.uuid'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'include?': type("'payorOnly' | 'payorAndDescendants'"),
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
    type({
      payorId: type('string.uuid'),
      updatedSince: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(PaymentDeltaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
