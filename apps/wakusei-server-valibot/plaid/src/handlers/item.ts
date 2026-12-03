import { os } from '@orpc/server'
import {
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemApplicationUnlinkRequestSchema,
  ItemApplicationUnlinkResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemProductsTerminateRequestSchema,
  ItemProductsTerminateResponseSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenCreateResponseSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenExchangeResponseSchema,
  ItemRemoveRequestSchema,
  ItemRemoveResponseSchema,
  ItemWebhookUpdateRequestSchema,
  ItemWebhookUpdateResponseSchema,
} from '../components'

export const postItemActivityList = os
  .route({
    method: 'POST',
    path: '/item/activity/list',
    tags: ['plaid'],
    summary: 'List a historical log of user consent events',
    description: 'List a historical log of user consent events',
  })
  .input(ItemActivityListRequestSchema)
  .output(ItemActivityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemApplicationList = os
  .route({
    method: 'POST',
    path: '/item/application/list',
    tags: ['plaid'],
    summary: "List a user's connected applications",
    description: "List a user's connected applications",
  })
  .input(ItemApplicationListRequestSchema)
  .output(ItemApplicationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemApplicationUnlink = os
  .route({
    method: 'POST',
    path: '/item/application/unlink',
    tags: ['plaid'],
    summary: "Unlink a user's connected application",
    description:
      "Unlink a user's connected application. On an unlink request, Plaid will immediately revoke the Application's access to the User's data.  The User will have to redo the OAuth authentication process in order to restore functionality.\n\nThis endpoint only removes ongoing data access permissions, therefore the User will need to reach out to the Application itself in order to disable and delete their account and delete any data that the Application already received (if the Application does not do so by default).\n\nThis endpoint should be called in real time as the User is unlinking an Application, and should not be batched in order to ensure that the change is reflected as soon as possible.",
  })
  .input(ItemApplicationUnlinkRequestSchema)
  .output(ItemApplicationUnlinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemApplicationScopesUpdate = os
  .route({
    method: 'POST',
    path: '/item/application/scopes/update',
    tags: ['plaid'],
    summary: 'Update the scopes of access for a particular application',
    description:
      'Enable consumers to update product access on selected accounts for an application.',
    successDescription: 'success',
  })
  .input(ItemApplicationScopesUpdateRequestSchema)
  .output(ItemApplicationScopesUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemGet = os
  .route({
    method: 'POST',
    path: '/item/get',
    tags: ['plaid'],
    summary: 'Retrieve an Item',
    description: 'Returns information about the status of an Item.',
    successDescription: 'success',
  })
  .input(ItemGetRequestSchema)
  .output(ItemGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemRemove = os
  .route({
    method: 'POST',
    path: '/item/remove',
    tags: ['plaid'],
    summary: 'Remove an Item',
    description:
      "The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.\n\nCalling `/item/remove` is a recommended best practice when offboarding users or if a user chooses to disconnect an account linked via Plaid. For subscription products, such as Transactions, Liabilities, and Investments, calling `/item/remove` is required to end subscription billing for the Item, unless the end user revoked permission (e.g. via [https://my.plaid.com/](https://my.plaid.com/)). For more details, see [Subscription fee model](https://plaid.com/docs/account/billing/#subscription-fee).\n\nOn a Trial plan, calling `/item/remove` does not impact the number of remaining Trial Items (bank connections) you have available.\n\nRemoving an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove access to them specifically using the `/asset_report/remove` endpoint.\n\nAlso note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.\n\nAPI versions 2019-05-29 and earlier return a `removed` boolean as part of the response.",
    successDescription: 'success',
  })
  .input(ItemRemoveRequestSchema)
  .output(ItemRemoveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemProductsTerminate = os
  .route({
    method: 'POST',
    path: '/item/products/terminate',
    tags: ['plaid'],
    summary: 'Terminate products for an Item',
    description:
      "The `/item/products/terminate` endpoint allows you to terminate an Item. Once terminated, the `access_token` associated with the Item is no longer valid, billing for the Item's products is ended, and relevant webhooks are fired.\n\n`/item/products/terminate` is the recommended way to offboard users or disconnect accounts linked via Plaid.",
    successDescription: 'success',
  })
  .input(ItemProductsTerminateRequestSchema)
  .output(ItemProductsTerminateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemWebhookUpdate = os
  .route({
    method: 'POST',
    path: '/item/webhook/update',
    tags: ['plaid'],
    summary: 'Update Webhook URL',
    description:
      'The POST `/item/webhook/update` allows you to update the webhook URL associated with an Item. This request triggers a [`WEBHOOK_UPDATE_ACKNOWLEDGED`](https://plaid.com/docs/api/items/#webhook_update_acknowledged) webhook to the newly specified webhook URL.',
  })
  .input(ItemWebhookUpdateRequestSchema)
  .output(ItemWebhookUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemAccessTokenInvalidate = os
  .route({
    method: 'POST',
    path: '/item/access_token/invalidate',
    tags: ['plaid'],
    summary: 'Invalidate access_token',
    description:
      'By default, the `access_token` associated with an Item does not expire and should be stored in a persistent, secure manner.\n\nYou can use the `/item/access_token/invalidate` endpoint to rotate the `access_token` associated with an Item. The endpoint returns a new `access_token` and immediately invalidates the previous `access_token`.\n',
  })
  .input(ItemAccessTokenInvalidateRequestSchema)
  .output(ItemAccessTokenInvalidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemPublicTokenExchange = os
  .route({
    method: 'POST',
    path: '/item/public_token/exchange',
    tags: ['plaid'],
    summary: 'Exchange public token for an access token',
    description:
      'Exchange a Link `public_token` for an API `access_token`. Link hands off the `public_token` client-side via the `onSuccess` callback once a user has successfully created an Item. The `public_token` is ephemeral and expires after 30 minutes. An `access_token` does not expire, but can be revoked by calling `/item/remove`.\n\nThe response also includes an `item_id` that should be stored with the `access_token`. The `item_id` is used to identify an Item in a webhook. The `item_id` can also be retrieved by making an `/item/get` request.',
  })
  .input(ItemPublicTokenExchangeRequestSchema)
  .output(ItemPublicTokenExchangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemPublicTokenCreate = os
  .route({
    method: 'POST',
    path: '/item/public_token/create',
    tags: ['plaid'],
    summary: '(Deprecated) Create public token',
    description:
      'Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).\n\nIf you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.\n\nA `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.\n\nThe `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.',
    deprecated: true,
  })
  .input(ItemPublicTokenCreateRequestSchema)
  .output(ItemPublicTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItemImport = os
  .route({
    method: 'POST',
    path: '/item/import',
    tags: ['plaid'],
    summary: 'Import Item',
    description:
      '`/item/import` creates an Item for one of your customers and returns an `access_token`, which the other Permissions Manager endpoints take in place of a customer identifier. You supply your own identifier for the customer as `user_auth.user_id`.\n\nThe endpoint is idempotent and the `access_token` it returns is long-lived: repeated calls for the same `user_auth.user_id` return the same token.\n\nUpon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the data provider API endpoints you have already integrated.',
  })
  .input(ItemImportRequestSchema)
  .output(ItemImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
