import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSectionFormat: t.procedure
    .input(
      v.object({
        section: v.picklist([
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
        format: v.picklist(['json', 'jsonp']),
        callback: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ results: v.array(ArticleSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
