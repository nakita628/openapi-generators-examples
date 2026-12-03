import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountTypeEnumSchema,
  CategoryInputResourceIdentifierSchema,
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  GetAccountResponseSchema,
  GetCategoryResponseSchema,
  GetTransactionResponseSchema,
  GetWebhookResponseSchema,
  ListAccountsResponseSchema,
  ListCategoriesResponseSchema,
  ListTagsResponseSchema,
  ListTransactionsResponseSchema,
  ListWebhookDeliveryLogsResponseSchema,
  ListWebhooksResponseSchema,
  OwnershipTypeEnumSchema,
  PingResponseSchema,
  TagInputResourceIdentifierSchema,
  TransactionStatusEnumSchema,
  WebhookEventCallbackSchema,
} from './components'

export const contract = {
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['Accounts'],
      summary: 'List accounts',
      description:
        'Retrieve a paginated list of all accounts for the currently\nauthenticated user. The returned list is paginated and can be scrolled\nby following the `prev` and `next` links where present.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'filter[accountType]': v.optional(AccountTypeEnumSchema),
        'filter[ownershipType]': v.optional(OwnershipTypeEnumSchema),
      }),
    )
    .output(ListAccountsResponseSchema),
  getAccountsAccountIdTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountId}/transactions',
      tags: ['Transactions'],
      summary: 'List transactions by account',
      description:
        'Retrieve a list of all transactions for a specific account. The returned\nlist is [paginated](#pagination) and can be scrolled by following the\n`next` and `prev` links where present. To narrow the results to a\nspecific date range pass one or both of `filter[since]` and\n`filter[until]` in the query string. These filter parameters\n**should not** be used for pagination. Results are ordered newest first\nto oldest last.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        accountId: v.string(),
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'filter[status]': v.optional(TransactionStatusEnumSchema),
        'filter[since]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'filter[until]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'filter[category]': v.optional(v.string()),
        'filter[tag]': v.optional(v.string()),
      }),
    )
    .output(ListTransactionsResponseSchema),
  getAccountsId: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}',
      tags: ['Accounts'],
      summary: 'Retrieve account',
      description: 'Retrieve a specific account by providing its unique identifier.\n',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GetAccountResponseSchema),
  getCategories: oc
    .route({
      method: 'GET',
      path: '/categories',
      tags: ['Categories'],
      summary: 'List categories',
      description:
        'Retrieve a list of all categories and their ancestry. The returned list\nis not paginated.\n',
      successDescription: 'Successful Response',
    })
    .input(v.object({ 'filter[parent]': v.optional(v.string()) }))
    .output(ListCategoriesResponseSchema),
  getCategoriesId: oc
    .route({
      method: 'GET',
      path: '/categories/{id}',
      tags: ['Categories'],
      summary: 'Retrieve category',
      description: 'Retrieve a specific category by providing its unique identifier.\n',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GetCategoryResponseSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'List tags',
      description:
        'Retrieve a list of all tags currently in use. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered lexicographically.\nThe `transactions` relationship for each tag exposes a link\nto get the transactions with the given tag.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListTagsResponseSchema),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'List transactions',
      description:
        'Retrieve a list of all transactions across all accounts for the currently\nauthenticated user. The returned list is [paginated](#pagination) and can\nbe scrolled by following the `next` and `prev` links where present. To\nnarrow the results to a specific date range pass one or both of\n`filter[since]` and `filter[until]` in the query string. These filter\nparameters **should not** be used for pagination. Results are ordered\nnewest first to oldest last.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'filter[status]': v.optional(TransactionStatusEnumSchema),
        'filter[since]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'filter[until]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'filter[category]': v.optional(v.string()),
        'filter[tag]': v.optional(v.string()),
      }),
    )
    .output(ListTransactionsResponseSchema),
  getTransactionsId: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Retrieve transaction',
      description: 'Retrieve a specific transaction by providing its unique identifier.\n',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GetTransactionResponseSchema),
  patchTransactionsTransactionIdRelationshipsCategory: oc
    .route({
      method: 'PATCH',
      path: '/transactions/{transactionId}/relationships/category',
      tags: ['Categories'],
      summary: 'Categorize transaction',
      description:
        'Updates the category associated with a transaction. Only transactions\nfor which `isCategorizable` is set to true support this operation. The\n`id` is taken from the list exposed on `/categories` and cannot be one of\nthe top-level (parent) categories. To de-categorize a transaction, set\nthe entire `data` key to `null`. An HTTP `204` is returned on success.\nThe associated category, along with its request URL is also exposed via\nthe `category` relationship on the transaction resource returned from\n`/transactions/{id}`.\n',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        transactionId: v.string(),
        data: v.pipe(
          v.nullable(CategoryInputResourceIdentifierSchema),
          v.description(
            'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
          ),
        ),
      }),
    ),
  postTransactionsTransactionIdRelationshipsTags: oc
    .route({
      method: 'POST',
      path: '/transactions/{transactionId}/relationships/tags',
      tags: ['Tags'],
      summary: 'Add tags to transaction',
      description:
        'Associates one or more tags with a specific transaction. No more than 6\ntags may be present on any single transaction. Duplicate tags are\nsilently ignored. An HTTP `204` is returned on success. The associated\ntags, along with this request URL, are also exposed via the `tags`\nrelationship on the transaction resource returned from\n`/transactions/{id}`.\n',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        transactionId: v.string(),
        data: v.pipe(
          v.array(TagInputResourceIdentifierSchema),
          v.description('The tags to add to or remove from the transaction.\n'),
        ),
      }),
    ),
  deleteTransactionsTransactionIdRelationshipsTags: oc
    .route({
      method: 'DELETE',
      path: '/transactions/{transactionId}/relationships/tags',
      tags: ['Tags'],
      summary: 'Remove tags from transaction',
      description:
        'Disassociates one or more tags from a specific transaction. Tags that are\nnot associated are silently ignored. An HTTP `204` is returned on\nsuccess. The associated tags, along with this request URL, are also\nexposed via the `tags` relationship on the transaction resource returned\nfrom `/transactions/{id}`.\n',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        transactionId: v.string(),
        data: v.pipe(
          v.array(TagInputResourceIdentifierSchema),
          v.description('The tags to add to or remove from the transaction.\n'),
        ),
      }),
    ),
  getUtilPing: oc
    .route({
      method: 'GET',
      path: '/util/ping',
      tags: ['Utility endpoints'],
      summary: 'Ping',
      description:
        'Make a basic ping request to the API. This is useful to verify that\nauthentication is functioning correctly. On authentication success an\nHTTP `200` status is returned. On failure an HTTP `401` error response\nis returned.\n',
      successDescription: 'Successful Response',
    })
    .output(PingResponseSchema),
  getWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description:
        'Retrieve a list of configured webhooks. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered oldest first to\nnewest last.\n',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListWebhooksResponseSchema),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['Webhooks'],
      summary: 'Create webhook',
      description:
        'Create a new webhook with a given URL. The URL will receive webhook\nevents as JSON-encoded `POST` requests. The URL must respond with a HTTP\n`200` status on success.\n\nThere is currently a limit of 10 webhooks at any given time. Once this\nlimit is reached, existing webhooks will need to be deleted before new\nwebhooks can be created.\n\nEvent delivery is retried with exponential backoff if the URL is\nunreachable or it does not respond with a `200` status. The response\nincludes a `secretKey` attribute, which is used to sign requests sent to\nthe webhook URL. It will not be returned from any other endpoints within\nthe Up API. If the `secretKey` is lost, simply create a new webhook with\nthe same URL, capture its `secretKey` and then delete the original\nwebhook. See [Handling webhook events](#callback_post_webhookURL) for\ndetails on how to process webhook events.\n\nIt is probably a good idea to test the webhook by\n[sending it a `PING` event](#post_webhooks_webhookId_ping) after creating\nit.\n',
      successStatus: 201,
    })
    .input(CreateWebhookRequestSchema)
    .output(CreateWebhookResponseSchema),
  getWebhooksId: oc
    .route({
      method: 'GET',
      path: '/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Retrieve webhook',
      description: 'Retrieve a specific webhook by providing its unique identifier.\n',
      successDescription: 'Successful Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GetWebhookResponseSchema),
  deleteWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Delete webhook',
      description:
        'Delete a specific webhook by providing its unique identifier. Once\ndeleted, webhook events will no longer be sent to the configured URL.\n',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ id: v.string() })),
  getWebhooksWebhookIdLogs: oc
    .route({
      method: 'GET',
      path: '/webhooks/{webhookId}/logs',
      tags: ['Webhooks'],
      summary: 'List webhook logs',
      description:
        'Retrieve a list of delivery logs for a webhook by providing its unique\nidentifier. This is useful for analysis and debugging purposes. The\nreturned list is [paginated](#pagination) and can be scrolled by\nfollowing the `next` and `prev` links where present. Results are ordered\nnewest first to oldest last. Logs may be automatically purged after a\nperiod of time.\n',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        webhookId: v.string(),
        'page[size]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListWebhookDeliveryLogsResponseSchema),
  postWebhooksWebhookIdPing: oc
    .route({
      method: 'POST',
      path: '/webhooks/{webhookId}/ping',
      tags: ['Webhooks'],
      summary: 'Ping webhook',
      description:
        'Send a `PING` event to a webhook by providing its unique identifier.\nThis is useful for testing and debugging purposes. The event is delivered\nasynchronously and its data is returned in the response to this request.\n',
      successStatus: 201,
      successDescription: 'Successful response',
    })
    .input(v.object({ webhookId: v.string() }))
    .output(WebhookEventCallbackSchema),
}
