import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMocks = os
  .route({
    method: 'GET',
    path: '/mocks',
    tags: ['Mocks'],
    summary: 'All Mocks',
    description:
      'This endpoint fetches all the mocks that you have created.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .output(
    type({
      'mocks?': type(
        type({
          'collection?': 'string',
          'environment?': 'string',
          'id?': 'string',
          'mockUrl?': 'string',
          'owner?': 'string',
          'uid?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMocks = os
  .route({
    method: 'POST',
    path: '/mocks',
    tags: ['Mocks'],
    summary: 'Create Mock',
    description:
      'This endpoint allows you to create a mock on a collection. You can also provide an environment UID to resolve any environment variables in the collection.\n\nYou can also specify the context of a workspace to create a mock in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(type({ 'mock?': type({ 'collection?': 'string', 'environment?': 'string' }) }))
  .output(
    type({
      'mock?': type({
        'collection?': 'string',
        'environment?': 'string',
        'id?': 'string',
        'mockUrl?': 'string',
        'owner?': 'string',
        'uid?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMocksMockUid = os
  .route({
    method: 'GET',
    path: '/mocks/{mock_uid}',
    tags: ['Mocks'],
    summary: 'Single Mock',
    description:
      'This endpoint fetches you the basic information about a single mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(type({ mock_uid: type('string') }))
  .output(
    type({
      'mock?': type({
        'collection?': 'string',
        'environment?': 'string',
        'id?': 'string',
        'mockUrl?': 'string',
        'owner?': 'string',
        'uid?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMocksMockUid = os
  .route({
    method: 'PUT',
    path: '/mocks/{mock_uid}',
    tags: ['Mocks'],
    summary: 'Update Mock',
    description:
      'This endpoint allows you to update a mock you have created using its `uid`. The endpoint allows you to edit fields,\n* name\n* environment\n* description\n* private\n* versionTag\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'success Response',
  })
  .input(
    type({
      mock_uid: type('string'),
      'mock?': type({
        'description?': 'string',
        'environment?': 'string',
        'name?': 'string',
        'private?': 'boolean',
        'versionTag?': 'string',
      }),
    }),
  )
  .output(
    type({
      'mock?': type({
        'collection?': 'string',
        'config?': type({
          'headers?': 'unknown[]',
          'matchBody?': 'boolean',
          'matchQueryParams?': 'boolean',
          'matchWildcards?': 'boolean',
        }),
        'environment?': 'string',
        'id?': 'string',
        'mockUrl?': 'string',
        'name?': 'string',
        'owner?': 'string',
        'uid?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMocksMockUid = os
  .route({
    method: 'DELETE',
    path: '/mocks/{mock_uid}',
    tags: ['Mocks'],
    summary: 'Delete Mock',
    description:
      'This endpoint allows you to delete an existing mock using its `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(type({ mock_uid: type('string') }))
  .output(type({ 'mock?': type({ 'id?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMocksMockUidPublish = os
  .route({
    method: 'POST',
    path: '/mocks/{mock_uid}/publish',
    tags: ['Mocks'],
    summary: 'Publish Mock',
    description:
      'This endpoint publishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
    successDescription: 'Success Response',
  })
  .input(type({ mock_uid: type('string') }))
  .output(type({ 'mock?': type({ 'id?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMocksMockUidUnpublish = os
  .route({
    method: 'DELETE',
    path: '/mocks/{mock_uid}/unpublish',
    tags: ['Mocks'],
    summary: 'Unpublish Mock',
    description:
      'This endpoint unpublishes the mock you have created using its `uid`\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key ` request header or `apikey` URL query parameter.',
    successDescription: 'Success Response',
  })
  .input(type({ mock_uid: type('string') }))
  .output(type({ 'mock?': type({ 'id?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
