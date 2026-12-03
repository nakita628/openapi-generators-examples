import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSectionFormat: t.procedure
    .input(
      z.object({
        section: z.enum([
          'home',
          'opinion',
          'world',
          'national',
          'politics',
          'upshot',
          'nyregion',
          'business',
          'technology',
          'science',
          'health',
          'sports',
          'arts',
          'books',
          'movies',
          'theater',
          'sundayreview',
          'fashion',
          'tmagazine',
          'food',
          'travel',
          'magazine',
          'realestate',
          'automobiles',
          'obituaries',
          'insider',
        ]),
        format: z.enum(['json', 'jsonp']),
        callback: z.string().exactOptional(),
      }),
    )
    .output(z.object({ results: z.array(ArticleSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
