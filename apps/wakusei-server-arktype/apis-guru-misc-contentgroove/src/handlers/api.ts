import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1Clips = os
  .route({
    method: 'GET',
    path: '/api/v1/clips',
    summary: 'list clips',
    successDescription: 'successful',
  })
  .input(
    type({
      'filter?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'page?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'sort?': type(
        "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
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
    type({
      data: type({
        attributes: type({
          end_time: 'number',
          media_id: 'string',
          name: 'string',
          start_time: 'number',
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ClipsId = os
  .route({
    method: 'PUT',
    path: '/api/v1/clips/{id}',
    summary: 'update clip',
    successDescription: 'successful',
  })
  .input(
    type({
      id: type('string'),
      data: type({
        attributes: type({ 'end_time?': 'number', 'name?': 'string', 'start_time?': 'number' }),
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
  .input(type({ id: type('string') }))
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
    type({
      'filter?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'page?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'sort?': type(
        "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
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
    type({
      data: type({
        attributes: type({
          'description?': 'string',
          'name?': 'string',
          'source_url?': 'string',
          'upload_id?': 'string',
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MediasId = os
  .route({
    method: 'PUT',
    path: '/api/v1/medias/{id}',
    summary: 'update media',
    successDescription: 'successful',
  })
  .input(
    type({
      id: type('string'),
      data: type({ attributes: type({ 'description?': 'string', 'name?': 'string' }) }),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1WebhookSubscriptions = os
  .route({
    method: 'GET',
    path: '/api/v1/webhook_subscriptions',
    summary: 'list webhook subscriptions',
    successDescription: 'successful',
  })
  .input(
    type({
      'filter?': type('unknown').pipe((data) => {
        if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
        const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : data
      }, type({})),
      'sort?': type(
        "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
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
    type({
      data: type({ attributes: type({ 'subscribed_events?': 'unknown[]', url: 'string' }) }),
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1WebhookSubscriptionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/webhook_subscriptions/{id}',
    summary: 'delete webhook subscription',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
