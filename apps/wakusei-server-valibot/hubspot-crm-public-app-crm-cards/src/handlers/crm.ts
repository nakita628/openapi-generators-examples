import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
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
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      actions: CardActionsSchema,
      display: CardDisplayBodySchema,
      fetch: CardFetchBodySchema,
      title: v.pipe(
        v.string(),
        v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
        v.metadata({ examples: [null] }),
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
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      allowDuplicateAppCardIds: v.pipe(
        v.boolean(),
        v.description(
          'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
        ),
        v.metadata({ examples: [null] }),
      ),
      appCardId: v.pipe(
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
          'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      helpdeskAppCardId: v.optional(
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
            'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      legacyCrmCardId: v.pipe(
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
          'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      tabAppCardId: v.optional(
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
          v.metadata({ examples: [null] }),
        ),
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
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
    v.object({
      appId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      actions: v.optional(CardActionsSchema),
      display: v.optional(CardDisplayBodySchema),
      fetch: v.optional(CardFetchBodyPatchSchema),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
  )
  .output(PublicCardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
