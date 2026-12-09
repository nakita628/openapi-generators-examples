import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ activities: v.array(AccountV2Schema) })))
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
    v.object({
      ican: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The ican of the account to retrieve',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ican of the account to retrieve'),
      ),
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
    v.object({
      ican: v.pipe(
        v.string(),
        v.description('The unique id for the account'),
        v.metadata({ examples: ['12345'] }),
      ),
      accountName: v.optional(
        v.pipe(
          v.string(),
          v.description('This is the name the account will be updated to.'),
          v.metadata({ examples: ['John Doe'] }),
        ),
      ),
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
    v.object({
      ican: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The ican of the account to retrieve',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ican of the account to retrieve'),
      ),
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
  .output(v.partial(v.object({ activities: v.array(ActivitySchema) })))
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
    v.object({
      paymentRequestCode: v.pipe(
        v.string(),
        v.description('The unique 8-character code identifying the payment request.'),
        v.metadata({ examples: ['1234abcd'] }),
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
    v.object({
      paymentRequestCode: v.pipe(
        v.string(),
        v.description('The unique 8-character code identifying the payment request.'),
        v.metadata({ examples: ['1234abcd'] }),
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
    v.object({
      paymentRequestCode: v.pipe(
        v.string(),
        v.description('The unique 8-character code identifying the payment request.'),
        v.metadata({ examples: ['1234abcd'] }),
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
    v.object({
      sellCurrency: v.pipe(v.string(), v.description('The currency the money is currently in')),
      buyCurrency: v.pipe(
        v.string(),
        v.description('The currency the money is being converted to'),
      ),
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
    v.object({
      webhookId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The ID of the webhook to test',
            examples: [32],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ID of the webhook to test'),
        v.metadata({ examples: [32] }),
      ),
      event: v.pipe(
        v.picklist([
          'LODGEMENT_RECEIVED',
          'PAYMENT_RECEIVED',
          'PAYMENT_REQUEST_PAYMENT_RECEIVED',
          'ACCOUNT_CREATED',
          'CARD_CREATED',
          'CARD_AUTHORISATION',
          'CARD_SETTLEMENT',
          'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
          'PIS_LODGEMENT_RECEIVED',
        ]),
        v.description(
          'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
        ),
        v.metadata({ examples: ['CARD_AUTHORISATION'] }),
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
  .output(v.any())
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
  .input(
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The UUID for the batch'),
        v.metadata({ examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'] }),
      ),
    }),
  )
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
  .input(
    v.object({
      paymentUuid: v.pipe(
        v.string(),
        v.description('The unique id for the transaction.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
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
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              examples: ['0'],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
          v.metadata({ examples: ['0'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              examples: ['10'],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The number of records to return. Defaults to 10 - max is 200.'),
          v.metadata({ examples: ['10'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        total: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('total number of batches returned'),
          v.metadata({ examples: [1] }),
        ),
        items: v.array(BatchItemInternationalTransferSchema),
      }),
    ),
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
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
      icanFrom: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The Fire account ID for the fire.com account the funds are taken from.'),
          v.metadata({ examples: [2001] }),
        ),
      ),
      payeeId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the existing payee'),
          v.metadata({ examples: [15002] }),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
          ),
          v.metadata({ examples: [500] }),
        ),
      ),
      myRef: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The reference on the transaction for your records - not shown to the beneficiary.',
          ),
          v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
        ),
      ),
      yourRef: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The reference on the transaction - displayed on the beneficiary bank statement.',
          ),
          v.metadata({ examples: ['ACME LTD - INV 23434'] }),
        ),
      ),
      paymentReason: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
          ),
          v.metadata({ examples: ['Invoice Payment, Salary/Dividend Payment'] }),
        ),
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
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
      itemUuid: v.pipe(v.string(), v.description('The uuid of the item to remove.')),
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
    v.object({
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'Lists a specific User',
            examples: [14059],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('Lists a specific User'),
        v.metadata({ examples: [14059] }),
      ),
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
  .output(v.array(BusinessServiceSchema))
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
    v.object({
      paymentRequestCode: v.pipe(
        v.string(),
        v.description('The code of the payment request to update'),
        v.metadata({ examples: ['xyzabcde'] }),
      ),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description('The status to update the payment request to'),
          v.metadata({ examples: ['ACTIVE'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
