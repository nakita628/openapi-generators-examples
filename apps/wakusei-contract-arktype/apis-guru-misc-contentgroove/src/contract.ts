import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiV1Clips: oc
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
    ),
  postApiV1Clips: oc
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
    ),
  getApiV1ClipsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/clips/{id}',
      summary: 'show clip',
      successDescription: 'successful',
    })
    .input(type({ id: type('string') })),
  putApiV1ClipsId: oc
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
    ),
  deleteApiV1ClipsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/clips/{id}',
      summary: 'delete clip',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(type({ id: type('string') })),
  getApiV1DirectUploads: oc.route({
    method: 'GET',
    path: '/api/v1/direct_uploads',
    summary: 'prepare presigned upload url',
    successDescription: 'successful',
  }),
  getApiV1Medias: oc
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
    ),
  postApiV1Medias: oc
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
    ),
  getApiV1MediasId: oc
    .route({
      method: 'GET',
      path: '/api/v1/medias/{id}',
      summary: 'show media',
      successDescription: 'successful',
    })
    .input(type({ id: type('string') })),
  putApiV1MediasId: oc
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
    ),
  deleteApiV1MediasId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/medias/{id}',
      summary: 'delete media',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(type({ id: type('string') })),
  getApiV1WebhookSubscriptions: oc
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
    ),
  postApiV1WebhookSubscriptions: oc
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
    ),
  getApiV1WebhookSubscriptionsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/webhook_subscriptions/{id}',
      summary: 'show webhook subscription',
      successDescription: 'successful',
    })
    .input(type({ id: type('string') })),
  deleteApiV1WebhookSubscriptionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/webhook_subscriptions/{id}',
      summary: 'delete webhook subscription',
      successStatus: 204,
      successDescription: 'no content',
    })
    .input(type({ id: type('string') })),
}
