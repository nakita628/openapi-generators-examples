import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV1Clips = os
  .route({
    method: 'GET',
    path: '/api/v1/clips',
    summary: 'list clips',
    successDescription: 'successful',
  })
  .input(
    z.object({
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      page: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort: z
        .enum([
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ])
        .exactOptional(),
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
    z.object({
      data: z.object({
        attributes: z.object({
          end_time: z.number().meta({ examples: [12.3] }),
          media_id: z.string().meta({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
          name: z.string().meta({ examples: ['Example New Clip'] }),
          start_time: z.number().meta({ examples: [10.1] }),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ClipsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/clips/{id}',
    summary: 'update clip',
    successDescription: 'successful',
  })
  .input(
    z.object({
      id: z.string(),
      data: z.object({
        attributes: z.object({
          end_time: z
            .number()
            .meta({ examples: [12.3] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Example Clip'] })
            .exactOptional(),
          start_time: z
            .number()
            .meta({ examples: [10.1] })
            .exactOptional(),
        }),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      page: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort: z
        .enum([
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ])
        .exactOptional(),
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
    z.object({
      data: z.object({
        attributes: z.object({
          description: z
            .string()
            .meta({ examples: ['Video description'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Video name'] })
            .exactOptional(),
          source_url: z
            .string()
            .meta({
              examples: [
                '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
              ],
            })
            .exactOptional(),
          upload_id: z
            .string()
            .meta({
              examples: [
                '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
              ],
            })
            .exactOptional(),
        }),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MediasId = os
  .route({
    method: 'PUT',
    path: '/api/v1/medias/{id}',
    summary: 'update media',
    successDescription: 'successful',
  })
  .input(
    z.object({
      id: z.string(),
      data: z.object({
        attributes: z.object({
          description: z
            .string()
            .meta({ examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Why Electric Planes are Inevitably Coming'] })
            .exactOptional(),
        }),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhookSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/webhook_subscriptions',
    summary: 'list webhook subscriptions',
    successDescription: 'successful',
  })
  .input(
    z.object({
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort: z
        .enum([
          'created_at',
          '-created_at',
          'original_created_at',
          '-original_created_at',
          'name',
          '-name',
        ])
        .exactOptional(),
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
    z.object({
      data: z.object({
        attributes: z.object({
          subscribed_events: z
            .array(z.any())
            .meta({ examples: [['media.processing_finished']] })
            .exactOptional(),
          url: z.string().meta({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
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
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WebhookSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/webhook_subscriptions/{id}',
    summary: 'delete webhook subscription',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
