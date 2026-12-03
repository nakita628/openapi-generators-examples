import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const mocksRouter = t.router({
  getMocks: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMocks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMocksMockUid: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMocksMockUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMocksMockUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMocksMockUidPublish: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMocksMockUidUnpublish: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
