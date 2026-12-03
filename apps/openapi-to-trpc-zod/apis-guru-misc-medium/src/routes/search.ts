import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArticlesQueryQuery: t.procedure
    .input(z.object({ query: z.string().meta({ examples: ['startup'] }) }))
    .output(
      z.object({
        articles: z.array(z.string().meta({ examples: ['6556feb21311'] })).exactOptional(),
        search_query: z
          .string()
          .meta({ examples: ['startup'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchListsQueryQuery: t.procedure
    .input(z.object({ query: z.string().meta({ examples: ['artificial intelligence'] }) }))
    .output(
      z.object({
        lists: z.array(z.string().meta({ examples: ['a8266c175cda'] })).exactOptional(),
        search_query: z
          .string()
          .meta({ examples: ['artificial intelligence'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPublicationsQueryQuery: t.procedure
    .input(z.object({ query: z.string().meta({ examples: ['mental health'] }) }))
    .output(
      z.object({
        publications: z.array(z.string().meta({ examples: ['8d6b8a439e32'] })).exactOptional(),
        search_query: z
          .string()
          .meta({ examples: ['mental health'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTagsQueryQuery: t.procedure
    .input(z.object({ query: z.string().meta({ examples: ['blockchain'] }) }))
    .output(
      z.object({
        search_query: z
          .string()
          .meta({ examples: ['blockchain'] })
          .exactOptional(),
        tags: z.array(z.string().meta({ examples: ['blockchain-technology'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchUsersQueryQuery: t.procedure
    .input(z.object({ query: z.string().meta({ examples: ['data engineer'] }) }))
    .output(
      z.object({
        search_query: z
          .string()
          .meta({ examples: ['data engineer'] })
          .exactOptional(),
        users: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
