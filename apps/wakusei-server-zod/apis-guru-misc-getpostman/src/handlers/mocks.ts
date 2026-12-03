import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      mocks: z
        .array(
          z.object({
            collection: z
              .string()
              .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
              .exactOptional(),
            environment: z
              .string()
              .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
            mockUrl: z
              .string()
              .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['1679925'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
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
  .input(
    z.object({
      mock: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      mock: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
          mockUrl: z
            .string()
            .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['1679925'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ mock_uid: z.string() }))
  .output(
    z.object({
      mock: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
          mockUrl: z
            .string()
            .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['1679925'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      mock_uid: z.string(),
      mock: z
        .object({
          description: z
            .string()
            .meta({ examples: ['example describing update mock description'] })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['My Mock Server'] })
            .exactOptional(),
          private: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          versionTag: z
            .string()
            .meta({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      mock: z
        .object({
          collection: z
            .string()
            .meta({ examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'] })
            .exactOptional(),
          config: z
            .object({
              headers: z.array(z.any()).exactOptional(),
              matchBody: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              matchQueryParams: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
              matchWildcards: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
            })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
            .exactOptional(),
          mockUrl: z
            .string()
            .meta({ examples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['My Mock Server'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['11582779'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ mock_uid: z.string() }))
  .output(
    z.object({
      mock: z
        .object({
          id: z
            .string()
            .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ mock_uid: z.string() }))
  .output(
    z.object({
      mock: z
        .object({
          id: z
            .string()
            .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ mock_uid: z.string() }))
  .output(
    z.object({
      mock: z
        .object({
          id: z
            .string()
            .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
