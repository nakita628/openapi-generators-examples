import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mocksRouter = t.router({
  getMocks: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMocks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMocksMockUid: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMocksMockUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMocksMockUid: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMocksMockUidPublish: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMocksMockUidUnpublish: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
