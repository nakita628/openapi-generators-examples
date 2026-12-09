import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AccountSchema,
  AppCreatedSchema,
  ApplicationSchema,
  AspspSchema,
  AuthenticationDataSchema,
  BatchApproverSchema,
  BatchItemBankTransferSchema,
  BatchItemInternalTransferSchema,
  BatchRequestSchema,
  BatchSchema,
  CardSchema,
  DirectDebitSchema,
  MandateSchema,
  NewAccountSchema,
  NewApiApplicationSchema,
  NewBatchItemResponseSchema,
  NewBatchResponseSchema,
  NewBatchSchema,
  NewCardResponseSchema,
  NewCardSchema,
  NewPaymentRequestSchema,
  PayeeSchema,
  PaymentRequestResponseSchema,
  PaymentRequestSchema,
  PermissionSchema,
  TransactionSchema,
  UserSchema,
} from '../components'

export const postV1AppsAccesstokens = os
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
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Accounts = os
  .route({
    method: 'GET',
    path: '/v1/accounts',
    tags: ['Accounts'],
    summary: 'List accounts',
    description:
      'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
    successDescription: 'An array of account objects.',
  })
  .output(v.partial(v.object({ accounts: v.array(AccountSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Accounts = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsIcan = os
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
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Cards = os
  .route({
    method: 'GET',
    path: '/v1/cards',
    tags: ['Debit Cards'],
    summary: 'List debit cards',
    description:
      'This endpoint returns a list of cards related to your Fire account. You will need to enable PERM_BUSINESS_GET_CARDS to use this endpoint.',
    successDescription: 'Successful response',
  })
  .output(v.partial(v.object({ cards: v.array(CardSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Cards = os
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
  .output(NewCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MeCardsCardIdTransactions = os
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
    v.object({
      cardId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The cardid of the card to retrieve the associated transactions',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The cardid of the card to retrieve the associated transactions'),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The number of records to return'),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The page of records to return',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The page of records to return'),
        ),
      ),
    }),
  )
  .output(
    v.array(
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
            v.description('The total number of card transactions in the list.'),
            v.metadata({ examples: [1] }),
          ),
          dateRangeTo: v.pipe(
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
            v.description('milisecond timestamp of date range to value.'),
            v.metadata({ examples: [1547744156603] }),
          ),
          transactions: v.array(TransactionSchema),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MeCardsCardIdBlock = os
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
    v.object({
      cardId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The cardid of the card to block',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The cardid of the card to block'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MeCardsCardIdUnblock = os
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
    v.object({
      cardId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The cardid of the card to unblock',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The cardid of the card to unblock'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Paymentrequests = os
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
  .output(PaymentRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PaymentrequestsPaymentRequestCode = os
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
    v.object({
      paymentRequestCode: v.pipe(
        v.string(),
        v.description('The unique 8-character code identifying the payment request.'),
        v.metadata({ examples: ['1234abcd'] }),
      ),
    }),
  )
  .output(PaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Aspsps = os
  .route({
    method: 'GET',
    path: '/v1/aspsps',
    tags: ['Open Banking'],
    summary: 'Get list of ASPSPs / Banks',
    description:
      'This endpoint will return all ASPSPs (Account Servicing Payment Service Provider) / banks available to you for open banking payments. The list can be filtered by currency. You will need to enable PERM_BUSINESS_GET_ASPSPS to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
    successDescription: 'A list of ASPSPs the customers can use to pay a payment.\n',
  })
  .input(v.object({ currency: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of ASPSPs in the list.'),
          v.metadata({ examples: [10] }),
        ),
        aspsps: v.array(AspspSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Users = os
  .route({
    method: 'GET',
    path: '/v1/users',
    tags: ['Profile Management'],
    summary: 'List all users',
    description:
      'This endpoint will retrieve the details of all Fire users on your account. You will need to enable PERM_BUSINESS_GET_USERS to use this endpoint.',
    successDescription: 'List of all Users.',
  })
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersUserId = os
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Apps = os
  .route({
    method: 'GET',
    path: '/v1/apps',
    tags: ['API and Webhooks'],
    summary: 'List all API applications',
    description:
      'This endpoint returns a list of API applications created under your Fire account. You will need to enable PERM_BUSINESS_GET_APPS to use this endpoint.',
    successDescription: 'Successful response',
  })
  .output(v.partial(v.object({ applications: v.array(ApplicationSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Apps = os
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
  .output(AppCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsApplicationIdPermissions = os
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
    v.object({
      applicationId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description:
              'The number associated with the app to retrieve the associated permissions',
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The number associated with the app to retrieve the associated permissions'),
      ),
    }),
  )
  .output(v.partial(v.object({ permissions: v.array(PermissionSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AppsPermissions = os
  .route({
    method: 'GET',
    path: '/v1/apps/permissions',
    tags: ['API and Webhooks'],
    summary: 'List all permissions for API applications',
    description:
      'This endpoint will list all permissions available for any API application you have created on your Fire account. You will need to enable PERM_BUSINESS_GET_APPS_PERMISSIONS to use this endpoint.',
    successDescription: 'An array of permission objects.',
  })
  .output(v.partial(v.object({ permissions: v.array(PermissionSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Payees = os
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The number of records to return. Defaults to 10 - max is 200.',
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
        ),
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
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of payees in the list.'),
          v.metadata({ examples: [1] }),
        ),
        fundingSources: v.array(PayeeSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PayeesPayeeId = os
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
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The unique ID of the payee.',
            examples: [346748],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The unique ID of the payee.'),
        v.metadata({ examples: [346748] }),
      ),
    }),
  )
  .output(PayeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1PayeesPayeeIdTransactions = os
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
    v.object({
      payeeId: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({
            type: 'integer',
            format: 'int64',
            description: 'The unique ID of the payee.',
            examples: [346748],
          }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The unique ID of the payee.'),
        v.metadata({ examples: [346748] }),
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
          v.description('The total number of card transactions in the list.'),
          v.metadata({ examples: [1] }),
        ),
        dateRangeTo: v.pipe(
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
          v.description('milisecond timestamp of date range to value.'),
          v.metadata({ examples: [1547744156603] }),
        ),
        transactions: v.array(TransactionSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Directdebits = os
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
  .input(v.object({ mandateUuid: v.string() }))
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
          v.description('Number of direct debits found'),
          v.metadata({ examples: [1] }),
        ),
        directdebits: v.array(DirectDebitSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1DirectdebitsDirectDebitUuid = os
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
    v.object({
      directDebitUuid: v.pipe(
        v.string(),
        v.description('The uuid of the direct debit to retrieve.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .output(DirectDebitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DirectdebitsDirectDebitUuidReject = os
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
    v.object({
      directDebitUuid: v.pipe(
        v.string(),
        v.description('The uuid of the direct debit to retrieve.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Mandates = os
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
          v.description('Number of direct debits found'),
          v.metadata({ examples: [1] }),
        ),
        mandates: v.array(MandateSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MandatesMandateUuid = os
  .route({
    method: 'GET',
    path: '/v1/mandates/{mandateUuid}',
    tags: ['Direct Debits'],
    summary: 'Get the details of a direct debit mandate',
    description:
      'This endpoint will allow you to retrieve all details for a direct debit mandate. You will need to enable PERM_BUSINESS_GET_MANDATE to use this endpoint.\n',
    successDescription: 'Retrieve all details for a direct debit mandate.',
  })
  .input(
    v.object({
      mandateUuid: v.pipe(
        v.string(),
        v.description('The uuid of the mandate to retrieve.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .output(MandateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MandatesMandateUuid = os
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
    v.object({
      mandateUuid: v.pipe(
        v.string(),
        v.description('The uuid of the mandate to update.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
      alias: v.optional(
        v.pipe(
          v.string(),
          v.description('The alias of the mandate'),
          v.metadata({ examples: ['Mandate1'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MandatesMandateUuidCancel = os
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
  .input(
    v.object({
      mandateUuid: v.pipe(
        v.string(),
        v.description('The uuid of the mandate to cancel.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MandatesMandateUuidActivate = os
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
  .input(
    v.object({
      mandateUuid: v.pipe(
        v.string(),
        v.description('The uuid of the mandate to activate.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Batches = os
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
    v.object({
      batchTypes: v.optional(
        v.pipe(
          v.picklist(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE']),
          v.description('The type of the batch. Can be one of the listed enums.'),
          v.metadata({ examples: ['INTERNAL_TRANSFER'] }),
        ),
      ),
      orderBy: v.optional(
        v.pipe(
          v.literal('DATE'),
          v.description('You can order the batches by date. No other options at this time'),
          v.metadata({ examples: ['DATE'] }),
        ),
      ),
      order: v.optional(
        v.pipe(
          v.picklist(['DESC', 'ASC']),
          v.description('You can order the batches by ascending or descending order.'),
          v.metadata({ examples: ['DESC'] }),
        ),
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
        batchRequests: v.array(BatchRequestSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Batches = os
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
  .output(NewBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchesBatchUuidInternaltransfers = os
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
        items: v.array(BatchItemInternalTransferSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchesBatchUuidInternaltransfers = os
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
          v.description('The account ID for the fire.com account the funds are taken from'),
          v.metadata({ examples: [2001] }),
        ),
      ),
      icanTo: v.optional(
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
          v.description('The account ID for the fire.com account the funds are directed to'),
          v.metadata({ examples: [3221] }),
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
            'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
          ),
          v.metadata({ examples: [10000] }),
        ),
      ),
      ref: v.optional(
        v.pipe(
          v.string(),
          v.description('The reference on the transaction'),
          v.metadata({ examples: ['Moving funds to Operating Account'] }),
        ),
      ),
    }),
  )
  .output(NewBatchItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchesBatchUuidBanktransfers = os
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
        items: v.array(BatchItemBankTransferSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchesBatchUuidBanktransfers = os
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
  .input(
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .output(NewBatchItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BatchesBatchUuidInternaltransfersItemUuid = os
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
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
      itemUuid: v.pipe(
        v.string(),
        v.description('The uuid of the item to remove.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BatchesBatchUuidBanktransfersItemUuid = os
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

export const getV1BatchesBatchUuid = os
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
  .input(
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .output(BatchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1BatchesBatchUuid = os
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
  .input(
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BatchesBatchUuid = os
  .route({
    method: 'DELETE',
    path: '/v1/batches/{batchUuid}',
    tags: ['Batch Payments'],
    summary: 'Cancel a batch',
    description:
      'This endpoint will cancel a batch from being processed. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH to use this endpoint.',
    successDescription: 'Batch payment deleted successfully.',
  })
  .input(
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchesBatchUuidApprovals = os
  .route({
    method: 'GET',
    path: '/v1/batches/{batchUuid}/approvals',
    tags: ['Batch Payments'],
    summary: 'List approvals for a batch',
    description:
      'This endpoint will return a list of the approvers for the selected batch. You will need to enable PERM_BUSINESS_GET_BATCH_APPROVALS to use this endpoint.',
    successDescription: 'A list of approvers for this batch.',
  })
  .input(
    v.object({
      batchUuid: v.pipe(
        v.string(),
        v.description('The uuid of the batch.'),
        v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
      ),
    }),
  )
  .output(BatchApproverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
