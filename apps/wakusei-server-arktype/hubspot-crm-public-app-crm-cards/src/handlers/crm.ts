import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CardActionsSchema,
  CardDisplayBodySchema,
  CardFetchBodyPatchSchema,
  CardFetchBodySchema,
  CardMigrateViewsResponseSchema,
  IntegratorCardPayloadResponseSchema,
  PublicCardListResponseSchema,
  PublicCardResponseSchema,
} from '../components'

export const getCrmExtensionsCardsDev202609SampleResponse = os
  .route({
    method: 'GET',
    path: '/crm/extensions/cards-dev/2026-09/sample-response',
    tags: ['Basic'],
    summary: 'Get sample card detail response',
    description:
      'Returns an example card detail response. This is the payload with displayed details for a card that will be shown to a user. An app should send this in response to the data fetch request.',
    successDescription: 'successful operation',
  })
  .output(IntegratorCardPayloadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmExtensionsCardsDev202609AppId = os
  .route({
    method: 'GET',
    path: '/crm/extensions/cards-dev/2026-09/{appId}',
    tags: ['Basic'],
    summary: 'Get all cards',
    description: 'Returns a list of cards for a given app.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PublicCardListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmExtensionsCardsDev202609AppId = os
  .route({
    method: 'POST',
    path: '/crm/extensions/cards-dev/2026-09/{appId}',
    tags: ['Basic'],
    summary: 'Create a new card',
    description:
      'Defines a new card that will become active on an account when this app is installed.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      actions: CardActionsSchema,
      display: CardDisplayBodySchema,
      fetch: CardFetchBodySchema,
      title: type('string').describe(
        'The top-level title for this card. Displayed to users in the CRM UI.',
      ),
    }),
  )
  .output(PublicCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmExtensionsCardsDev202609AppIdViewsMigrate = os
  .route({
    method: 'POST',
    path: '/crm/extensions/cards-dev/2026-09/{appId}/views/migrate',
    tags: ['Advanced'],
    summary: 'Migrate Card Views',
    description:
      'Swaps a Legacy CRM Card with an App Card in views. Reference the "Migrate a legacy CRM card to an app card" docs for more information',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      allowDuplicateAppCardIds: type('boolean').describe(
        'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
      ),
      appCardId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
        ),
      'helpdeskAppCardId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
        ),
      legacyCrmCardId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
        ),
      'tabAppCardId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CardMigrateViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmExtensionsCardsDev202609AppIdCardId = os
  .route({
    method: 'GET',
    path: '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}',
    tags: ['Basic'],
    summary: 'Get a card.',
    description: 'Returns the definition for a card with the given ID.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      cardId: type('string'),
    }),
  )
  .output(PublicCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmExtensionsCardsDev202609AppIdCardId = os
  .route({
    method: 'DELETE',
    path: '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}',
    tags: ['Basic'],
    summary: 'Delete a card',
    description:
      "Permanently deletes a card definition with the given ID. Once deleted, data fetch requests for this card will no longer be sent to your service. This can't be undone.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      cardId: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmExtensionsCardsDev202609AppIdCardId = os
  .route({
    method: 'PATCH',
    path: '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}',
    tags: ['Basic'],
    summary: 'Update a card',
    description: 'Update a card definition with new details.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      cardId: type('string'),
      'actions?': CardActionsSchema,
      'display?': CardDisplayBodySchema,
      'fetch?': CardFetchBodyPatchSchema,
      'title?': type('string').describe(
        'The top-level title for this card. Displayed to users in the CRM UI.',
      ),
    }),
  )
  .output(PublicCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
