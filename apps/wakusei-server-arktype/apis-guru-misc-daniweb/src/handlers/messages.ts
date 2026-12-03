import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ID: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to(
                  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
                ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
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
    type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'offset?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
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
    type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    }),
  )
  .output(EndpointGetMessagesIDMetadataCollectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
