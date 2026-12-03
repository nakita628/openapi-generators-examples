import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArticlesQueryQuery: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
    .output(
      v.partial(
        v.object({
          articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['6556feb21311'] }))),
          search_query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchListsQueryQuery: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['a8266c175cda'] }))),
          search_query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPublicationsQueryQuery: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })) }))
    .output(
      v.partial(
        v.object({
          publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['8d6b8a439e32'] }))),
          search_query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTagsQueryQuery: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }))
    .output(
      v.partial(
        v.object({
          search_query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
          tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['blockchain-technology'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchUsersQueryQuery: t.procedure
    .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })) }))
    .output(
      v.partial(
        v.object({
          search_query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })),
          users: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
