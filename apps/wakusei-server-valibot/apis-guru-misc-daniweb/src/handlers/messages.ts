import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointGetMessagesIDMetadataCollectionsSchema,
  EndpointGetMessagesIDMetadataSchema,
  EndpointGetMessagesIDSchema,
  EndpointPostMessagesIDMetadataSchema,
  EndpointPostMessagesMetadataFiltersSchema,
} from '../components'

export const postMessagesMetadataFilters = os
  .route({
    method: 'POST',
    path: '/messages/metadata/filters',
    tags: ['messages'],
    description:
      'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
    successDescription: 'Valid Response',
  })
  .output(EndpointPostMessagesMetadataFiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesID = os
  .route({
    method: 'GET',
    path: '/messages/{ID}',
    tags: ['messages'],
    description:
      "Fetch an array of messages. You can only retrieve messages authored by you or by users who exist within the current access token's bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        ),
        v.maxLength(100),
      ),
    }),
  )
  .output(EndpointGetMessagesIDSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesIDMetadata = os
  .route({
    method: 'GET',
    path: '/messages/{ID}/metadata',
    tags: ['messages'],
    description:
      "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      offset: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
    }),
  )
  .output(EndpointGetMessagesIDMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesIDMetadata = os
  .route({
    method: 'POST',
    path: '/messages/{ID}/metadata',
    tags: ['messages'],
    description:
      "Attach one-to-many key/value pairs of metadata to a message, so long as the user who authored the message exists within the current access token's bubble. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by you or the other user in the message's conversation, using an access token which grants you access to the user who authored the message, if it wasn't you; Bubbled metadata by you or the other user in the message's conversation, using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message, if it wasn't you; Private metadata by you, so long as you are using an access token existing within the current bubble.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(EndpointPostMessagesIDMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesIDMetadataCollections = os
  .route({
    method: 'GET',
    path: '/messages/{ID}/metadata/collections',
    tags: ['messages'],
    description:
      "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who authored the message exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
    successDescription: 'Valid Response',
  })
  .input(
    v.object({
      ID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
    }),
  )
  .output(EndpointGetMessagesIDMetadataCollectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
