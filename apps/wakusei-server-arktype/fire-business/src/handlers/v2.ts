import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountV2Schema,
  ActivitySchema,
  AddressSchema,
  BatchItemInternationalTransferSchema,
  BusinessServiceSchema,
  FxRateSchema,
  LimitSchema,
  NewBatchItemResponseSchema,
  NewPayeesBatchSchema,
  PaymentRequestPaymentSchema,
  PaymentRequestReportSchema,
  PaymentRequestsSentSchema,
  PublicPaymentRequestSchema,
} from '../components'

export const getV2Accounts = os
  .route({
    method: 'GET',
    path: '/v2/accounts',
    tags: ['Accounts'],
    summary: 'List accounts (V2)',
    description:
      'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
    successDescription: 'An array of account objects.',
  })
  .output(type({ 'activities?': type(AccountV2Schema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2AccountsIcan = os
  .route({
    method: 'GET',
    path: '/v2/accounts/{ican}',
    tags: ['Accounts'],
    summary: 'Get details of an account (V2)',
    description:
      'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
    successDescription: 'An account information object.',
  })
  .input(
    type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    }),
  )
  .output(AccountV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2AccountsIcan = os
  .route({
    method: 'PUT',
    path: '/v2/accounts/{ican}',
    tags: ['Accounts'],
    summary: 'Update account configuration',
    description:
      'This endpoint changes the name associated with an account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT to use this endpoint.',
    successStatus: 204,
    successDescription: 'The account was updated.',
  })
  .input(
    type({
      ican: type('string').describe('The unique id for the account'),
      'accountName?': type('string').describe('This is the name the account will be updated to.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2AccountsIcanInternationaldetails = os
  .route({
    method: 'PUT',
    path: '/v2/accounts/{ican}/internationaldetails',
    tags: ['Accounts'],
    summary: 'Request international account details',
    description:
      'This endpoint will request international account details to be added to your Fire account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT_INTERNATIONALDETAILS to use this endpoint. Please note this feature is currently in pilot testing, and therefore only available to certain customers.',
    successStatus: 204,
    successDescription:
      "No body is returned - “Status 204 No Content” signifies the call was successful. You will need to call 'Get details of an account' to view your international account details.",
  })
  .input(
    type({
      ican: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ican of the account to retrieve'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Activities = os
  .route({
    method: 'GET',
    path: '/v2/activities',
    tags: ['Accounts'],
    summary: 'Get activity',
    description:
      'This endpoint will retrieve the details of all activity on your Fire Accounts. You will need to enable PERM_BUSINESS_GET_ACTIVITIES to use this endpoint.',
    successDescription: 'An array of activity objects.',
  })
  .output(type({ 'activities?': type(ActivitySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentrequestsPaymentRequestCodePayments = os
  .route({
    method: 'GET',
    path: '/v2/paymentrequests/{paymentRequestCode}/payments',
    tags: ['Open Banking'],
    summary: 'Get list of all payment attempts related to a payment request',
    description:
      'This endpoint will retrieve the list of payments attempted against an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS to use this endpoint.\n',
    successDescription: 'The Payment Request Payments',
  })
  .input(
    type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    }),
  )
  .output(PaymentRequestPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentrequestsPaymentRequestCodeReports = os
  .route({
    method: 'GET',
    path: '/v2/paymentrequests/{paymentRequestCode}/reports',
    tags: ['Open Banking'],
    summary: 'Get a report from a payment request',
    description:
      'This endpoint will retrieve a report for an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS to use this endpoint.\n',
    successDescription: 'The Payment Request Report',
  })
  .input(
    type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    }),
  )
  .output(PaymentRequestReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentrequestsSent = os
  .route({
    method: 'GET',
    path: '/v2/paymentrequests/sent',
    tags: ['Open Banking'],
    summary: 'Get a list of payment request transactions',
    description:
      'This endpoint will retrieve the list of open banking payment requests made on your account. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS to use this endpoint.\n',
    successDescription: 'The list of payment requests sent',
  })
  .output(PaymentRequestsSentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentrequestsPaymentRequestCodePublic = os
  .route({
    method: 'GET',
    path: '/v2/paymentrequests/{paymentRequestCode}/public',
    tags: ['Open Banking'],
    summary: 'List details of a public payment request',
    description:
      'This endpoint returns an object of payment request information. You will need to enable PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST to use this endpoint.',
    successDescription: 'The Payment Request Information',
  })
  .input(
    type({
      paymentRequestCode: type('string').describe(
        'The unique 8-character code identifying the payment request.',
      ),
    }),
  )
  .output(PublicPaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2FxRate = os
  .route({
    method: 'GET',
    path: '/v2/fx/rate',
    tags: ['FX'],
    summary: 'Get FX rates',
    description:
      'This endpoint returns the exchange rate between two currencies. You will need to enable PERM_BUSINESS_GET_FX_RATE to use this endpoint.',
    successDescription: 'An object of FX information',
  })
  .input(
    type({
      sellCurrency: type('string').describe('The currency the money is currently in'),
      buyCurrency: type('string').describe('The currency the money is being converted to'),
    }),
  )
  .output(FxRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Limits = os
  .route({
    method: 'GET',
    path: '/v2/limits',
    tags: ['Profile Management'],
    summary: 'List all limits',
    description:
      'This endpoint returns an array of limit information. You will need to enable PERM_BUSINESS_GET_LIMITS to use this endpoint.',
    successDescription: 'An object of limit information',
  })
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2WebhooksWebhookIdEventsEventTest = os
  .route({
    method: 'GET',
    path: '/v2/webhooks/{webhookId}/events/{event}/test',
    tags: ['API and Webhooks'],
    summary: 'Send test webhooks',
    description:
      'This endpoint sends a test webhook response for a selected event to the chosen URL. You will need to enable PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST to use this endpoint.',
    successDescription: 'Webhook test sent.',
  })
  .input(
    type({
      webhookId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the webhook to test'),
      event: type(
        "'LODGEMENT_RECEIVED' | 'PAYMENT_RECEIVED' | 'PAYMENT_REQUEST_PAYMENT_RECEIVED' | 'ACCOUNT_CREATED' | 'CARD_CREATED' | 'CARD_AUTHORISATION' | 'CARD_SETTLEMENT' | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED' | 'PIS_LODGEMENT_RECEIVED'",
      ).describe(
        'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Webhooks = os
  .route({
    method: 'GET',
    path: '/v2/webhooks',
    tags: ['API and Webhooks'],
    summary: 'List all webhooks',
    description:
      'This endpoint lists all webhooks on your Fire account. You will need to enable PERM_BUSINESS_GET_WEBHOOKS to use this endpoint.',
    successDescription: 'An object of information about your webhooks',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BatchesBatchUuidNewpayees = os
  .route({
    method: 'GET',
    path: '/v2/batches/{batchUuid}/newpayees',
    tags: ['Batch Payments'],
    summary: 'List new payees in a batch',
    description:
      'This endpoint will retrieve a list of details of batch items with new payees. You will need to enable PERM_BUSINESS_GET_BATCH_NEWPAYEES to use this endpoint.\n',
    successDescription: 'New Payee Object',
  })
  .input(type({ batchUuid: type('string').describe('The UUID for the batch') }))
  .output(NewPayeesBatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PaymentsPaymentUuid = os
  .route({
    method: 'GET',
    path: '/v2/payments/{paymentUuid}',
    tags: ['Open Banking'],
    summary: 'Get payment details',
    description:
      "This endpoint will return the details of a specific open banking payment. You will need to enable PERM_BUSINESS_GET_PAYMENT to use this endpoint.\n\nAs your customer goes through the payment submission journey, the payment status will change. The endpoint will return one of the following statuses:\n\n* `AWAITING_AUTHORISATION` - This is the initial status of all payments, indicating that the user has consented to be directed to their ASPSP/Bank's application. Payments remaining at this status may be considered abandoned.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts require dual authorisation for payments.\n* `NOT_AUTHORISED` - This is a final status, and indicates that the payment initiation was cancelled by the customer, rejected by the ASPSP/Bank, an error response returned by the ASPSP/Bank, eg. low balance in the customers account.\n* `PENDING` - The customer has authorised the payment in their app, but their ASPSP/bank may want to carry out an internal check before funding the transaction.\n* `AUTHORISED` - The payment is successfully initiated, having been authorised by your customer and their ASPSP/Bank.\n\nOnce the payment is successfully initiated, ie. `AUTHORISED`, the ASPSP/Bank should settle the funds, which are then applied to your Fire account.\n\n* `FUNDS_CONFIRMED` - This status is currently available for GBP payments only. The payment has been received by Fire and will be applied to your account in the next file run.\n* `SETTLED` - This is a final status, indicating that funds have been applied to your Fire GBP or EUR account.\n",
    successDescription: 'The Payment Request details object',
  })
  .input(type({ paymentUuid: type('string').describe('The unique id for the transaction.') }))
  .output(PaymentRequestPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2BatchesBatchUuidInternationaltransfers = os
  .route({
    method: 'GET',
    path: '/v2/batches/{batchUuid}/internationaltransfers',
    tags: ['Batch Payments'],
    summary: 'List items for an international transfer batch',
    description:
      'Returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
    successDescription:
      'A fire.com list object of Batch Items (Internal transfers, Bank transfers or International transfers).',
  })
  .input(
    type({
      batchUuid: type('string').describe('The uuid of the batch.'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
    }),
  )
  .output(
    type({
      'total?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('total number of batches returned'),
      'items?': type(BatchItemInternationalTransferSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2BatchesBatchUuidInternationaltransfers = os
  .route({
    method: 'POST',
    path: '/v2/batches/{batchUuid}/internationaltransfers',
    tags: ['Batch Payments'],
    summary: 'Add an international transfer to a Batch',
    description:
      'This endpoint allows you to add an international transfer to a batch. International transfers must be added to a batch using the Payee ID (**Mode 1**). Payees must be set up using the web application.\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n',
    successDescription:
      'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
  })
  .input(
    type({
      batchUuid: type('string').describe('The uuid of the batch.'),
      'icanFrom?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The Fire account ID for the fire.com account the funds are taken from.'),
      'payeeId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The ID of the existing payee'),
      'amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        ),
      'myRef?': type('string').describe(
        'The reference on the transaction for your records - not shown to the beneficiary.',
      ),
      'yourRef?': type('string').describe(
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      ),
      'paymentReason?': type('string').describe(
        'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      ),
    }),
  )
  .output(NewBatchItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2BatchesBatchUuidInternationaltransfersItemUuid = os
  .route({
    method: 'DELETE',
    path: '/v2/batches/{batchUuid}/internationaltransfers/{itemUuid}',
    tags: ['Batch Payments'],
    summary: 'Remove an international transfer from a batch',
    description:
      'This endpoint will remove a payment from an existing Batch (International Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
    successDescription: 'Batch payment deleted successfully.',
  })
  .input(
    type({
      batchUuid: type('string').describe('The uuid of the batch.'),
      itemUuid: type('string').describe('The uuid of the item to remove.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2UsersUserIdAddress = os
  .route({
    method: 'GET',
    path: '/v2/users/{userId}/address',
    tags: ['Profile Management'],
    summary: 'Get the address of a user',
    description:
      'This endpoint will return the address of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER_ADDRESS to use this endpoint.',
    successDescription: "A user's address",
  })
  .input(
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Lists a specific User'),
    }),
  )
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Services = os
  .route({
    method: 'GET',
    path: '/v2/services',
    tags: ['Profile Management'],
    summary: 'Get service Fees and info',
    description:
      'This endpoint returns an array of the services and fees associated with them. You will need to enable PERM_BUSINESS_GET_SERVICES to use this endpoint.',
    successDescription: 'An object of services information',
  })
  .output(type(BusinessServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2PaymentrequestsPaymentRequestCodeStatus = os
  .route({
    method: 'PUT',
    path: '/v2/paymentrequests/{paymentRequestCode}/status',
    tags: ['Open Banking'],
    summary: 'Update the status of a payment request',
    description:
      'This endpoint will update the status of a payment request. The payment request should be active or removed. You will need to enable PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS to use this endpoint.\n',
    successStatus: 204,
    successDescription: '204 no content',
  })
  .input(
    type({
      paymentRequestCode: type('string').describe('The code of the payment request to update'),
      'status?': type('string').describe('The status to update the payment request to'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
