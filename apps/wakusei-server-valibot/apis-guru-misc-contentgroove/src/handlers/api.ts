import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1Clips = os
  .route({
    method: 'GET',
    path: '/api/v1/clips',
    summary: 'list clips',
    successDescription: 'successful',
  })
  .input(
    v.object({
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      sort: v.optional(
        v.picklist([
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Clips = os
  .route({
    method: 'POST',
    path: '/api/v1/clips',
    summary: 'create clip',
    successDescription: 'successful',
  })
  .input(
    v.object({
      data: v.object({
        attributes: v.object({
          end_time: v.pipe(v.number(), v.metadata({ examples: [12.3] })),
          media_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Example New Clip'] })),
          start_time: v.pipe(v.number(), v.metadata({ examples: [10.1] })),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ClipsId = os
  .route({
    method: 'GET',
    path: '/api/v1/clips/{id}',
    summary: 'show clip',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ClipsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/clips/{id}',
    summary: 'update clip',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.string(),
      data: v.object({
        attributes: v.partial(
          v.object({
            end_time: v.pipe(v.number(), v.metadata({ examples: [12.3] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Example Clip'] })),
            start_time: v.pipe(v.number(), v.metadata({ examples: [10.1] })),
          }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ClipsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/clips/{id}',
    summary: 'delete clip',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DirectUploads = os
  .route({
    method: 'GET',
    path: '/api/v1/direct_uploads',
    summary: 'prepare presigned upload url',
    successDescription: 'successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Medias = os
  .route({
    method: 'GET',
    path: '/api/v1/medias',
    summary: 'list medias',
    successDescription: 'successful',
  })
  .input(
    v.object({
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      sort: v.optional(
        v.picklist([
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Medias = os
  .route({
    method: 'POST',
    path: '/api/v1/medias',
    summary: 'create media',
    successDescription: 'successful',
  })
  .input(
    v.object({
      data: v.object({
        attributes: v.partial(
          v.object({
            description: v.pipe(v.string(), v.metadata({ examples: ['Video description'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Video name'] })),
            source_url: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                ],
              }),
            ),
            upload_id: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                ],
              }),
            ),
          }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediasId = os
  .route({
    method: 'GET',
    path: '/api/v1/medias/{id}',
    summary: 'show media',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MediasId = os
  .route({
    method: 'PUT',
    path: '/api/v1/medias/{id}',
    summary: 'update media',
    successDescription: 'successful',
  })
  .input(
    v.object({
      id: v.string(),
      data: v.object({
        attributes: v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.metadata({
                examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'],
              }),
            ),
            name: v.pipe(
              v.string(),
              v.metadata({ examples: ['Why Electric Planes are Inevitably Coming'] }),
            ),
          }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1MediasId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/medias/{id}',
    summary: 'delete media',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhookSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/webhook_subscriptions',
    summary: 'list webhook subscriptions',
    successDescription: 'successful',
  })
  .input(
    v.object({
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.object({}),
        ),
      ),
      sort: v.optional(
        v.picklist([
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1WebhookSubscriptions = os
  .route({
    method: 'POST',
    path: '/api/v1/webhook_subscriptions',
    summary: 'create webhook subscription',
    successDescription: 'successful',
  })
  .input(
    v.object({
      data: v.object({
        attributes: v.object({
          subscribed_events: v.optional(
            v.pipe(v.array(v.any()), v.metadata({ examples: [['media.processing_finished']] })),
          ),
          url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
          ),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhookSubscriptionsId = os
  .route({
    method: 'GET',
    path: '/api/v1/webhook_subscriptions/{id}',
    summary: 'show webhook subscription',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WebhookSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/webhook_subscriptions/{id}',
    summary: 'delete webhook subscription',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
