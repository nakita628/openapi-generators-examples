import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ batchId: type('string.uuid') }))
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
    type({
      payeeId: type('string.uuid'),
      'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ payeeId: type('string.uuid') }))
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
  .input(type({ payeeId: type('string.uuid'), payorId: type('string.uuid') }))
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
    type({
      payeeId: type('string.uuid'),
      'address?': PayeeAddressV3Schema,
      'challenge?': ChallengeV3Schema,
      'company?': CompanyV3Schema,
      'email?': type('string.email | null'),
      'individual?': IndividualV3Schema,
      'language?': type('string').describe(
        'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
      ),
      'payeeType?': PayeeTypeEnumSchema,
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
    type({
      payeeId: type('string.uuid'),
      payorId: type('string.uuid'),
      remoteId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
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
    type({
      'payeeId?': type('string.uuid'),
      'payorId?': type('string.uuid'),
      'payorName?': type('string'),
      'remoteId?': type('string'),
      'status?': type(
        "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
      ),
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
    type({
      paymentId: type('string.uuid'),
      'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      payorId: type('string.uuid'),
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
    type({
      payoutId: type('string.uuid'),
      'remoteId?': type('string'),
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
    type({
      'payorId?': type('string.uuid'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
  .input(type({ payoutId: type('string.uuid') }))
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
    type({
      payoutId: type('string.uuid'),
      'fxRateDegredationThresholdPercentage?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Halt instruction if the FX rates have become worse since the last quote'),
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
  .input(type({ payoutId: type('string.uuid') }))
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
    type({
      payoutId: type('string.uuid'),
      'status?': type("'ACCEPTED' | 'REJECTED' | 'WITHDRAWN' | 'WITHDRAWABLE'"),
      'remoteId?': type('string'),
      'payorPaymentId?': type('string'),
      'sourceAccountName?': type('string'),
      'transmissionType?': type("'ACH' | 'SAME_DAY_ACH' | 'WIRE'"),
      'paymentMemo?': type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ payoutId: type('string.uuid') }))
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
    type({
      payoutId: type('string.uuid'),
      notificationsEnabled: type('boolean').describe(
        'Flag to indicate whether to receive notifications when scheduled payout is processed',
      ),
      scheduledFor: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('UTC timestamp for instructing the payout. Format is ISO-8601.'),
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
  .input(type({ payoutId: type('string.uuid') }))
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
    type({
      'physicalAccountName?': type('string'),
      'physicalAccountId?': type('string.uuid'),
      'payorId?': type('string.uuid'),
      'fundingAccountId?': type('string.uuid'),
      'includeUserDeleted?': type('string'),
      'type?': SourceAccountTypeV3Schema,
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
      'sort?': type('string').and(/[fundingRef|name|balance]+[:desc|:asc]/),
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
  .input(type({ sourceAccountId: type('string.uuid') }))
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
  .input(type({ sourceAccountId: type('string.uuid') }))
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
    type({
      sourceAccountId: type('string.uuid'),
      amount: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
        .describe('Amount to fund in minor units'),
      fundingAccountId: type('string.uuid').describe('The funding account id'),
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
    type({
      sourceAccountId: type('string.uuid'),
      minimumBalance: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
        .describe('Amount to set as minimum balance for notifications in minor units'),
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
    type({
      sourceAccountId: type('string.uuid'),
      amount: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
        .describe('Amount to transfer, in minor units'),
      currency: type('string')
        .and(/^[A-Z]{3}$/)
        .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
        .describe(
          'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
        ),
      toSourceAccountId: type('string.uuid').describe(
        "The 'to' source account id, which will be credited",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
