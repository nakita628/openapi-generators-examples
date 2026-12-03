import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        mocks: v.array(
          v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
              ),
              id: v.pipe(
                v.string(),
                v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
              mockUrl: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
                }),
              ),
              owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
              uid: v.pipe(
                v.string(),
                v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
              ),
            }),
          ),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            collection: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
            ),
            environment: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
            ),
          }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            collection: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
            ),
            environment: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
            mockUrl: v.pipe(
              v.string(),
              v.metadata({
                examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
              }),
            ),
            owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ mock_uid: v.string() }))
  .output(
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            collection: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
            ),
            environment: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
            mockUrl: v.pipe(
              v.string(),
              v.metadata({
                examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
              }),
            ),
            owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      mock_uid: v.string(),
      mock: v.optional(
        v.partial(
          v.object({
            description: v.pipe(
              v.string(),
              v.metadata({ examples: ['example describing update mock description'] }),
            ),
            environment: v.pipe(
              v.string(),
              v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
            private: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            versionTag: v.pipe(
              v.string(),
              v.metadata({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            collection: v.pipe(
              v.string(),
              v.metadata({ examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'] }),
            ),
            config: v.partial(
              v.object({
                headers: v.array(v.any()),
                matchBody: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                matchQueryParams: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                matchWildcards: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              }),
            ),
            environment: v.pipe(
              v.string(),
              v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
            ),
            mockUrl: v.pipe(
              v.string(),
              v.metadata({
                examples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'],
              }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
            owner: v.pipe(v.string(), v.metadata({ examples: ['11582779'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ mock_uid: v.string() }))
  .output(
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ mock_uid: v.string() }))
  .output(
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
            ),
          }),
        ),
      }),
    ),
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
  .input(v.object({ mock_uid: v.string() }))
  .output(
    v.partial(
      v.object({
        mock: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
