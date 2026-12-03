import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const mocksRouter = t.router({
  getMocks: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mocks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                collection: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                  }),
                ),
                environment: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                  }),
                ),
                mockUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                    ],
                  }),
                ),
                owner: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['1679925'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                }),
              ),
              mockUrl: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                  ],
                }),
              ),
              owner: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1679925'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                }),
              ),
              mockUrl: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io',
                  ],
                }),
              ),
              owner: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1679925'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock_uid: Schema.String,
          mock: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['example describing update mock description'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
              ),
              private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
              versionTag: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'],
                }),
              ),
              config: Schema.optionalKey(
                Schema.Struct({
                  headers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  matchBody: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                  ),
                  matchQueryParams: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                  matchWildcards: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                }),
              ),
              mockUrl: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io',
                  ],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
              ),
              owner: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['11582779'] }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
                }),
              ),
              uid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                }),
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mock: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
                }),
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
