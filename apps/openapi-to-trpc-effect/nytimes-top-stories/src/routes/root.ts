import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArticleSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getSectionFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          section: Schema.Literals([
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
          format: Schema.Literals(['json', 'jsonp']),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ results: Schema.optionalKey(Schema.Array(ArticleSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
