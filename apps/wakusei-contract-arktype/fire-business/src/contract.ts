import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccessTokenSchema,
  AccountSchema,
  AccountV2Schema,
  ActivitySchema,
  AddressSchema,
  AppCreatedSchema,
  ApplicationSchema,
  AspspSchema,
  AuthenticationDataSchema,
  BatchApproverSchema,
  BatchItemBankTransferSchema,
  BatchItemInternalTransferSchema,
  BatchItemInternationalTransferSchema,
  BatchRequestSchema,
  BatchSchema,
  BusinessServiceSchema,
  CardSchema,
  DirectDebitSchema,
  FxRateSchema,
  LimitSchema,
  MandateSchema,
  NewAccountSchema,
  NewApiApplicationSchema,
  NewBatchItemResponseSchema,
  NewBatchResponseSchema,
  NewBatchSchema,
  NewCardResponseSchema,
  NewCardSchema,
  NewPayeesBatchSchema,
  NewPaymentRequestSchema,
  PayeeSchema,
  PaymentRequestPaymentSchema,
  PaymentRequestReportSchema,
  PaymentRequestResponseSchema,
  PaymentRequestSchema,
  PaymentRequestsSentSchema,
  PermissionSchema,
  PublicPaymentRequestSchema,
  TransactionSchema,
  UserSchema,
} from './components'

export const contract = {
  postV1AppsAccesstokens: oc
    .route({
      method: 'POST',
      path: '/v1/apps/accesstokens',
      tags: ['Authentication'],
      summary: 'Authenticate with the API',
      description:
        'This endpoint is needed to generate your access token. Access to the API is by Bearer Access Tokens. These are valid for 15 minutes. You can have multiple Access Tokens active at the same time if needed. See the [Guide to Authentication](/docs/authentication) for full details.',
      successStatus: 201,
      successDescription: 'Access token created',
    })
    .input(AuthenticationDataSchema)
    .output(AccessTokenSchema),
  getV1Accounts: oc
    .route({
      method: 'GET',
      path: '/v1/accounts',
      tags: ['Accounts'],
      summary: 'List accounts',
      description:
        'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
      successDescription: 'An array of account objects.',
    })
    .output(type({ 'accounts?': type(AccountSchema).array() })),
  postV1Accounts: oc
    .route({
      method: 'POST',
      path: '/v1/accounts',
      tags: ['Accounts'],
      summary: 'Create a new Fire Account.',
      description:
        'This endpoint will create a new Fire account on your profile. You will need to enable PERM_BUSINESS_POST_ACCOUNTS to use this endpoint.\n\n**Please note there is a charge associated with creating a new account.**\n',
      successStatus: 201,
      successDescription: 'The details of the new account',
    })
    .input(NewAccountSchema)
    .output(AccountSchema),
  getV2Accounts: oc
    .route({
      method: 'GET',
      path: '/v2/accounts',
      tags: ['Accounts'],
      summary: 'List accounts (V2)',
      description:
        'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
      successDescription: 'An array of account objects.',
    })
    .output(type({ 'activities?': type(AccountV2Schema).array() })),
  getV2AccountsIcan: oc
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
    .output(AccountV2Schema),
  putV2AccountsIcan: oc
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
    ),
  putV2AccountsIcanInternationaldetails: oc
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
    ),
  getV2Activities: oc
    .route({
      method: 'GET',
      path: '/v2/activities',
      tags: ['Accounts'],
      summary: 'Get activity',
      description:
        'This endpoint will retrieve the details of all activity on your Fire Accounts. You will need to enable PERM_BUSINESS_GET_ACTIVITIES to use this endpoint.',
      successDescription: 'An array of activity objects.',
    })
    .output(type({ 'activities?': type(ActivitySchema).array() })),
  getV1AccountsIcan: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{ican}',
      tags: ['Accounts'],
      summary: 'Get details of an account',
      description:
        'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
      successDescription: 'An account object.',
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
    .output(AccountSchema),
  getV3AccountsIcanTransactions: oc
    .route({
      method: 'GET',
      path: '/v3/accounts/{ican}/transactions',
      tags: ['Transactions'],
      summary: 'List transactions for an account',
      description:
        'This endpoint will retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages. You will need to enable PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS to use this endpoint.\n',
      successDescription: 'An array of transaction objects for the account with a count (`total`).',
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
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
        'dateRangeFrom?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('A millisecond epoch time specifying the date range start date.'),
        'dateRangeTo?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('A millisecond epoch time specifying the date range end date.'),
        'startAfter?': type('string').describe(
          'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        ),
      }),
    )
    .output(
      type({
        'links?': type(
          type({
            'rel?': type('string').describe(
              'The relationship of this link to the current object - self, next, prev page.',
            ),
            'href?': type('string').describe('The URL of the linked page'),
          }),
        ).array(),
        'content?': type(TransactionSchema).array(),
      }),
    ),
  getV1Cards: oc
    .route({
      method: 'GET',
      path: '/v1/cards',
      tags: ['Debit Cards'],
      summary: 'List debit cards',
      description:
        'This endpoint returns a list of cards related to your Fire account. You will need to enable PERM_BUSINESS_GET_CARDS to use this endpoint.',
      successDescription: 'Successful response',
    })
    .output(type({ 'cards?': type(CardSchema).array() })),
  postV1Cards: oc
    .route({
      method: 'POST',
      path: '/v1/cards',
      tags: ['Debit Cards'],
      summary: 'Create a new Fire debit card',
      description:
        'This endpoint allows you to create a debit card to be linked to your Fire account. You can create multiple debit cards which can be linked to your Fire accounts. You will need to enable PERM_BUSINESS_POST_CARDS to use this endpoint.',
      successDescription: 'Card created successfully',
    })
    .input(NewCardSchema)
    .output(NewCardResponseSchema),
  getV1MeCardsCardIdTransactions: oc
    .route({
      method: 'GET',
      path: '/v1/me/cards/{cardId}/transactions',
      tags: ['Debit Cards'],
      summary: 'Get a list of debit card transactions',
      description:
        'This endpoint returns a list of cards transactions related to your Fire card. You will need to enable PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS to use this endpoint.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cardid of the card to retrieve the associated transactions'),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The page of records to return'),
      }),
    )
    .output(
      type(
        type({
          'total?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The total number of card transactions in the list.'),
          'dateRangeTo?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('milisecond timestamp of date range to value.'),
          'transactions?': type(TransactionSchema).array(),
        }),
      ).array(),
    ),
  postV1MeCardsCardIdBlock: oc
    .route({
      method: 'POST',
      path: '/v1/me/cards/{cardId}/block',
      tags: ['Debit Cards'],
      summary: 'Block a Fire debit card',
      description:
        'This endpoint allows you to block a card on your Fire account. This updates the status of an existing card to block which prevents any transactions being carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_BLOCK to use this endpoint.',
      successStatus: 204,
      successDescription:
        'No body is returned - “Status 204 No Content” signifies the call was successful.',
    })
    .input(
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cardid of the card to block'),
      }),
    ),
  postV1MeCardsCardIdUnblock: oc
    .route({
      method: 'POST',
      path: '/v1/me/cards/{cardId}/unblock',
      tags: ['Debit Cards'],
      summary: 'Unblock a Fire debit card',
      description:
        'This endpoint updates status of an existing card to unblock which means that transactions can be carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_UNBLOCK to use this endpoint.',
      successStatus: 204,
      successDescription:
        'No body is returned - “Status 204 No Content” signifies the call was successful.',
    })
    .input(
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cardid of the card to unblock'),
      }),
    ),
  postV1Paymentrequests: oc
    .route({
      method: 'POST',
      path: '/v1/paymentrequests',
      tags: ['Open Banking'],
      summary: 'Create a payment request',
      description:
        'This endpoint creates a new Open Banking Payment request. A code is returned that can be shared to your customers as a URL by any channel you wish. See our [Guide to Fire Open Payments](/docs/fire-open-payments) for more details. You will need to enable PERM_BUSINESS_POST_PAYMENT_REQUEST to use this endpoint. \n',
      successStatus: 201,
      successDescription: 'Payment Request created successfully',
    })
    .input(NewPaymentRequestSchema)
    .output(PaymentRequestResponseSchema),
  getV1PaymentrequestsPaymentRequestCode: oc
    .route({
      method: 'GET',
      path: '/v1/paymentrequests/{paymentRequestCode}',
      tags: ['Open Banking'],
      summary: 'Get payment request details',
      description:
        'This endpoint will retrieve the details of an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST to use this endpoint.\n',
      successDescription: 'The Payment Request details object',
    })
    .input(
      type({
        paymentRequestCode: type('string').describe(
          'The unique 8-character code identifying the payment request.',
        ),
      }),
    )
    .output(PaymentRequestSchema),
  getV2PaymentrequestsPaymentRequestCodePayments: oc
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
    .output(PaymentRequestPaymentSchema),
  getV2PaymentrequestsPaymentRequestCodeReports: oc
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
    .output(PaymentRequestReportSchema),
  getV2PaymentrequestsSent: oc
    .route({
      method: 'GET',
      path: '/v2/paymentrequests/sent',
      tags: ['Open Banking'],
      summary: 'Get a list of payment request transactions',
      description:
        'This endpoint will retrieve the list of open banking payment requests made on your account. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS to use this endpoint.\n',
      successDescription: 'The list of payment requests sent',
    })
    .output(PaymentRequestsSentSchema),
  getV2PaymentrequestsPaymentRequestCodePublic: oc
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
    .output(PublicPaymentRequestSchema),
  getV2FxRate: oc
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
    .output(FxRateSchema),
  getV2Limits: oc
    .route({
      method: 'GET',
      path: '/v2/limits',
      tags: ['Profile Management'],
      summary: 'List all limits',
      description:
        'This endpoint returns an array of limit information. You will need to enable PERM_BUSINESS_GET_LIMITS to use this endpoint.',
      successDescription: 'An object of limit information',
    })
    .output(LimitSchema),
  getV2WebhooksWebhookIdEventsEventTest: oc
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
    ),
  getV2Webhooks: oc
    .route({
      method: 'GET',
      path: '/v2/webhooks',
      tags: ['API and Webhooks'],
      summary: 'List all webhooks',
      description:
        'This endpoint lists all webhooks on your Fire account. You will need to enable PERM_BUSINESS_GET_WEBHOOKS to use this endpoint.',
      successDescription: 'An object of information about your webhooks',
    })
    .output(type('unknown')),
  getV2BatchesBatchUuidNewpayees: oc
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
    .output(NewPayeesBatchSchema),
  getV2PaymentsPaymentUuid: oc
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
    .output(PaymentRequestPaymentSchema),
  getV1Aspsps: oc
    .route({
      method: 'GET',
      path: '/v1/aspsps',
      tags: ['Open Banking'],
      summary: 'Get list of ASPSPs / Banks',
      description:
        'This endpoint will return all ASPSPs (Account Servicing Payment Service Provider) / banks available to you for open banking payments. The list can be filtered by currency. You will need to enable PERM_BUSINESS_GET_ASPSPS to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
      successDescription: 'A list of ASPSPs the customers can use to pay a payment.\n',
    })
    .input(type({ 'currency?': type('string') }))
    .output(
      type({
        'total?': type('number.integer').describe('The total number of ASPSPs in the list.'),
        'aspsps?': type(AspspSchema).array(),
      }),
    ),
  getV1Users: oc
    .route({
      method: 'GET',
      path: '/v1/users',
      tags: ['Profile Management'],
      summary: 'List all users',
      description:
        'This endpoint will retrieve the details of all Fire users on your account. You will need to enable PERM_BUSINESS_GET_USERS to use this endpoint.',
      successDescription: 'List of all Users.',
    })
    .output(type(UserSchema).array()),
  getV1UsersUserId: oc
    .route({
      method: 'GET',
      path: '/v1/users/{userId}',
      tags: ['Profile Management'],
      summary: 'Get the details of a user',
      description:
        'This endpoint will retrieve the details of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER to use this endpoint.',
      successDescription: 'Unique information about a User.',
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
    .output(UserSchema),
  getV1Apps: oc
    .route({
      method: 'GET',
      path: '/v1/apps',
      tags: ['API and Webhooks'],
      summary: 'List all API applications',
      description:
        'This endpoint returns a list of API applications created under your Fire account. You will need to enable PERM_BUSINESS_GET_APPS to use this endpoint.',
      successDescription: 'Successful response',
    })
    .output(type({ 'applications?': type(ApplicationSchema).array() })),
  postV1Apps: oc
    .route({
      method: 'POST',
      path: '/v1/apps',
      tags: ['API and Webhooks'],
      summary: 'Create an API Application',
      description:
        'This endpoint will create a new API Application on your Fire account with your chosen specified permissions. Please note that if there is no batch approval permissions included, the approval fields must be set to null. You will need to enable PERM_BUSINESS_POST_APPS to use this endpoint.',
      successStatus: 201,
      successDescription: 'API Application created successfully',
    })
    .input(NewApiApplicationSchema)
    .output(AppCreatedSchema),
  getV1AppsApplicationIdPermissions: oc
    .route({
      method: 'GET',
      path: '/v1/apps/{applicationId}/permissions',
      tags: ['API and Webhooks'],
      summary: 'List all permissions for an API application',
      description:
        'This endpoint will return all permissions you selected for a specific API application on your Fire account. You will need to enable PERM_BUSINESS_GET_APP_PERMISSIONS to use this endpoint.',
      successDescription: 'An array of permission objects.',
    })
    .input(
      type({
        applicationId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number associated with the app to retrieve the associated permissions'),
      }),
    )
    .output(type({ 'permissions?': type(PermissionSchema).array() })),
  getV1AppsPermissions: oc
    .route({
      method: 'GET',
      path: '/v1/apps/permissions',
      tags: ['API and Webhooks'],
      summary: 'List all permissions for API applications',
      description:
        'This endpoint will list all permissions available for any API application you have created on your Fire account. You will need to enable PERM_BUSINESS_GET_APPS_PERMISSIONS to use this endpoint.',
      successDescription: 'An array of permission objects.',
    })
    .output(type({ 'permissions?': type(PermissionSchema).array() })),
  getV1Payees: oc
    .route({
      method: 'GET',
      path: '/v1/payees',
      tags: ['Payees'],
      summary: 'List payees',
      description:
        'This endpoint will return all payees on your account. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCES to use this endpoint.\n',
      successDescription: 'An array of Payees',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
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
      }),
    )
    .output(
      type({
        'total?': type('number.integer').describe('The total number of payees in the list.'),
        'fundingSources?': type(PayeeSchema).array(),
      }),
    ),
  getV1PayeesPayeeId: oc
    .route({
      method: 'GET',
      path: '/v1/payees/{payeeId}',
      tags: ['Payees'],
      summary: 'Get details of a payee',
      description:
        'This endpoint will retrieve the details of a specific payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE to use this endpoint.\n',
      successDescription: 'An array of payee information',
    })
    .input(
      type({
        payeeId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The unique ID of the payee.'),
      }),
    )
    .output(PayeeSchema),
  getV1PayeesPayeeIdTransactions: oc
    .route({
      method: 'GET',
      path: '/v1/payees/{payeeId}/transactions',
      tags: ['Payees'],
      summary: 'List transaction for a payee account',
      description:
        'This endpoint retrieves the list of transactions and transaction information associated with a payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS to use this endpoint.\n',
      successDescription: 'An array of payee transaction information',
    })
    .input(
      type({
        payeeId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The unique ID of the payee.'),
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
          .describe('The total number of card transactions in the list.'),
        'dateRangeTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('milisecond timestamp of date range to value.'),
        'transactions?': type(TransactionSchema).array(),
      }),
    ),
  getV1Directdebits: oc
    .route({
      method: 'GET',
      path: '/v1/directdebits',
      tags: ['Direct Debits'],
      summary: 'List all direct debits',
      description:
        'This endpoint will retrieve all direct debit payments associated with a direct debit mandate. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBITS to use this endpoint.\n',
      successDescription:
        'Retrieve all direct debit payments associated with a direct debit mandate.',
    })
    .input(type({ mandateUuid: type('string') }))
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
          .describe('Number of direct debits found'),
        'directdebits?': type(DirectDebitSchema).array(),
      }),
    ),
  getV1DirectdebitsDirectDebitUuid: oc
    .route({
      method: 'GET',
      path: '/v1/directdebits/{directDebitUuid}',
      tags: ['Direct Debits'],
      summary: 'Get the details of a direct debit',
      description:
        'This endpoint will retrieve all details of a single direct debit collection/payment, whether successful or not. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBIT to use this endpoint.\n',
      successDescription: 'Retrieve all details of a single direct debit collection/payment',
    })
    .input(
      type({
        directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
      }),
    )
    .output(DirectDebitSchema),
  postV1DirectdebitsDirectDebitUuidReject: oc
    .route({
      method: 'POST',
      path: '/v1/directdebits/{directDebitUuid}/reject',
      tags: ['Direct Debits'],
      summary: 'Reject a direct debit',
      description:
        'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED. You will need to enable PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT to use this endpoint.\n',
      successStatus: 204,
      successDescription: '204 no content',
    })
    .input(
      type({
        directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
      }),
    ),
  getV1Mandates: oc
    .route({
      method: 'GET',
      path: '/v1/mandates',
      tags: ['Direct Debits'],
      summary: 'List all direct debit mandates',
      description:
        'This endpoint will list all mandates on your Fire account. You will need to enable PERM_BUSINESS_GET_MANDATES to use this endpoint.\n',
      successDescription: 'List all direct debit mandates.',
    })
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
          .describe('Number of direct debits found'),
        'mandates?': type(MandateSchema).array(),
      }),
    ),
  getV1MandatesMandateUuid: oc
    .route({
      method: 'GET',
      path: '/v1/mandates/{mandateUuid}',
      tags: ['Direct Debits'],
      summary: 'Get the details of a direct debit mandate',
      description:
        'This endpoint will allow you to retrieve all details for a direct debit mandate. You will need to enable PERM_BUSINESS_GET_MANDATE to use this endpoint.\n',
      successDescription: 'Retrieve all details for a direct debit mandate.',
    })
    .input(type({ mandateUuid: type('string').describe('The uuid of the mandate to retrieve.') }))
    .output(MandateSchema),
  putV1MandatesMandateUuid: oc
    .route({
      method: 'PUT',
      path: '/v1/mandates/{mandateUuid}',
      tags: ['Direct Debits'],
      summary: 'Update direct debit mandate alias',
      description:
        'This endpoint allows you to update Direct Debit Mandate Alias. You will need to enable PERM_BUSINESS_PUT_MANDATE to use this endpoint.\n',
      successStatus: 204,
      successDescription: '204 no content',
    })
    .input(
      type({
        mandateUuid: type('string').describe('The uuid of the mandate to update.'),
        'alias?': type('string').describe('The alias of the mandate'),
      }),
    ),
  postV1MandatesMandateUuidCancel: oc
    .route({
      method: 'POST',
      path: '/v1/mandates/{mandateUuid}/cancel',
      tags: ['Direct Debits'],
      summary: 'Cancel a direct debit mandate',
      description:
        'This endpoint allows you to cancel a direct debit mandate. You will need to enable PERM_BUSINESS_POST_MANDATE_CANCEL to use this endpoint.\n',
      successStatus: 204,
      successDescription: '204 no content',
    })
    .input(type({ mandateUuid: type('string').describe('The uuid of the mandate to cancel.') })),
  postV1MandatesMandateUuidActivate: oc
    .route({
      method: 'POST',
      path: '/v1/mandates/{mandateUuid}/activate',
      tags: ['Direct Debits'],
      summary: 'Activate a direct debit mandate',
      description:
        'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled. You will need to enable PERM_BUSINESS_POST_MANDATE_ACTIVATE to use this endpoint.\n',
      successStatus: 204,
      successDescription: '204 no content',
    })
    .input(type({ mandateUuid: type('string').describe('The uuid of the mandate to activate.') })),
  getV1Batches: oc
    .route({
      method: 'GET',
      path: '/v1/batches',
      tags: ['Batch Payments'],
      summary: 'List all batches',
      description:
        'This endpoint will return a list of batches with the specified types and statuses. You will need to enable PERM_BUSINESS_GET_BATCHES to use this endpoint.\n',
      successDescription: 'List all batches.',
    })
    .input(
      type({
        'batchTypes?': type(
          "'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'INTERNATIONAL_TRANSFER' | 'NEW_PAYEE'",
        ).describe('The type of the batch. Can be one of the listed enums.'),
        'orderBy?': type("'DATE'").describe(
          'You can order the batches by date. No other options at this time',
        ),
        'order?': type("'DESC' | 'ASC'").describe(
          'You can order the batches by ascending or descending order.',
        ),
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
        'batchRequests?': type(BatchRequestSchema).array(),
      }),
    ),
  postV1Batches: oc
    .route({
      method: 'POST',
      path: '/v1/batches',
      tags: ['Batch Payments'],
      summary: 'Create a new batch',
      description:
        'This endpoint will create a new batch. This opens a new batch container to hold specific transaction types in a certain currency. You will need to enable PERM_BUSINESS_POST_BATCHES to use this endpoint.\n',
      successDescription: 'Batch created successfully',
    })
    .input(NewBatchSchema)
    .output(NewBatchResponseSchema),
  getV1BatchesBatchUuidInternaltransfers: oc
    .route({
      method: 'GET',
      path: '/v1/batches/{batchUuid}/internaltransfers',
      tags: ['Batch Payments'],
      summary: 'List items for an internal transfer batch',
      description:
        'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS to use this endpoint.',
      successDescription:
        'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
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
        'items?': type(BatchItemInternalTransferSchema).array(),
      }),
    ),
  postV1BatchesBatchUuidInternaltransfers: oc
    .route({
      method: 'POST',
      path: '/v1/batches/{batchUuid}/internaltransfers',
      tags: ['Batch Payments'],
      summary: 'Add an internal transfer to a Batch',
      description:
        'This endpoint will add an internal transfer payment to an existing batch. Simply specify the source account, destination account, amount and a reference. You will need to enable PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS to use this endpoint.',
      successDescription:
        'Batch payment added successfully. Note* Please use batchUuid when submitting a batch, not batchItemUuid.',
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
          .describe('The account ID for the fire.com account the funds are taken from'),
        'icanTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The account ID for the fire.com account the funds are directed to'),
        'amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
          ),
        'ref?': type('string').describe('The reference on the transaction'),
      }),
    )
    .output(NewBatchItemResponseSchema),
  getV1BatchesBatchUuidBanktransfers: oc
    .route({
      method: 'GET',
      path: '/v1/batches/{batchUuid}/banktransfers',
      tags: ['Batch Payments'],
      summary: 'List items for a bank transfer batch',
      description:
        'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_BANKTRANSFERS to use this endpoint.',
      successDescription:
        'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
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
        'items?': type(BatchItemBankTransferSchema).array(),
      }),
    ),
  postV1BatchesBatchUuidBanktransfers: oc
    .route({
      method: 'POST',
      path: '/v1/batches/{batchUuid}/banktransfers',
      tags: ['Batch Payments'],
      summary: 'Add a bank transfer to a batch',
      description:
        'This endpoint will add a new bank transfer payment to a batch. There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\nYou will need to enable PERM_BUSINESS_POST_BATCH_BANKTRANSFERS to use this endpoint.\n',
      successDescription:
        'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
    })
    .input(type({ batchUuid: type('string').describe('The uuid of the batch.') }))
    .output(NewBatchItemResponseSchema),
  getV2BatchesBatchUuidInternationaltransfers: oc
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
    ),
  postV2BatchesBatchUuidInternationaltransfers: oc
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
    .output(NewBatchItemResponseSchema),
  deleteV1BatchesBatchUuidInternaltransfersItemUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/batches/{batchUuid}/internaltransfers/{itemUuid}',
      tags: ['Batch Payments'],
      summary: 'Remove an internal transfer from a batch',
      description:
        'This endpoint will remove a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS to use this endpoint.',
      successDescription: 'Batch payment deleted successfully.',
    })
    .input(
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        itemUuid: type('string').describe('The uuid of the item to remove.'),
      }),
    ),
  deleteV1BatchesBatchUuidBanktransfersItemUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/batches/{batchUuid}/banktransfers/{itemUuid}',
      tags: ['Batch Payments'],
      summary: 'Remove a bank transfer from a batch',
      description:
        'This endpoint will remove a payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS to use this endpoint.',
      successDescription: 'Batch payment deleted successfully.',
    })
    .input(
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        itemUuid: type('string').describe('The uuid of the item to remove.'),
      }),
    ),
  deleteV2BatchesBatchUuidInternationaltransfersItemUuid: oc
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
    ),
  getV1BatchesBatchUuid: oc
    .route({
      method: 'GET',
      path: '/v1/batches/{batchUuid}',
      tags: ['Batch Payments'],
      summary: 'Get the details of a batch',
      description:
        'This endpoint will return the details of the batch specified in the API endpoint - {batchUuid}. You will need to enable PERM_BUSINESS_GET_BATCH to use this endpoint.',
      successDescription:
        'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
    })
    .input(type({ batchUuid: type('string').describe('The uuid of the batch.') }))
    .output(BatchSchema),
  putV1BatchesBatchUuid: oc
    .route({
      method: 'PUT',
      path: '/v1/batches/{batchUuid}',
      tags: ['Batch Payments'],
      summary: 'Submit a batch',
      description:
        'This endpoint allows you to submit a batch (for approval in the case of a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state. You will need to enable PERM_BUSINESS_PUT_BATCH to use this endpoint.\n',
      successStatus: 204,
      successDescription:
        'No body is returned - a HTTP 204 No Content response signifies the call was successful.',
    })
    .input(type({ batchUuid: type('string').describe('The uuid of the batch.') })),
  deleteV1BatchesBatchUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/batches/{batchUuid}',
      tags: ['Batch Payments'],
      summary: 'Cancel a batch',
      description:
        'This endpoint will cancel a batch from being processed. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH to use this endpoint.',
      successDescription: 'Batch payment deleted successfully.',
    })
    .input(type({ batchUuid: type('string').describe('The uuid of the batch.') })),
  getV1BatchesBatchUuidApprovals: oc
    .route({
      method: 'GET',
      path: '/v1/batches/{batchUuid}/approvals',
      tags: ['Batch Payments'],
      summary: 'List approvals for a batch',
      description:
        'This endpoint will return a list of the approvers for the selected batch. You will need to enable PERM_BUSINESS_GET_BATCH_APPROVALS to use this endpoint.',
      successDescription: 'A list of approvers for this batch.',
    })
    .input(type({ batchUuid: type('string').describe('The uuid of the batch.') }))
    .output(BatchApproverSchema),
  getV2UsersUserIdAddress: oc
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
    .output(AddressSchema),
  getV2Services: oc
    .route({
      method: 'GET',
      path: '/v2/services',
      tags: ['Profile Management'],
      summary: 'Get service Fees and info',
      description:
        'This endpoint returns an array of the services and fees associated with them. You will need to enable PERM_BUSINESS_GET_SERVICES to use this endpoint.',
      successDescription: 'An object of services information',
    })
    .output(type(BusinessServiceSchema).array()),
  putV2PaymentrequestsPaymentRequestCodeStatus: oc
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
    ),
  postWebhook: oc.route({
    method: 'POST',
    path: '/webhook',
    tags: ['Webhooks'],
    summary: 'Event Webhook',
    description:
      "Webhooks allow you to be notified of events as they happen on your Fire accounts. The below sample response shows how a webhook from Fire will arrive at your server. See our 'Webhooks' guide for more detailed information.",
    successDescription:
      'A 200 response is required from your server. Returns a 200 response to indicate that the data was received successfully.',
  }),
}
