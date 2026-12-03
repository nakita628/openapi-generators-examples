import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexes: t.procedure
    .input(
      v.partial(
        v.object({
          primaryKey: v.pipe(v.string(), v.metadata({ examples: ['number'] })),
          uid: v.pipe(v.string(), v.metadata({ examples: ['books'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooks: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooks: t.procedure
    .input(
      v.partial(v.object({ primaryKey: v.pipe(v.string(), v.metadata({ examples: ['title'] })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksDocuments: t.procedure
    .input(
      v.object({
        primaryKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
        body: v.pipe(
          v.array(
            v.partial(
              v.object({
                author: v.pipe(v.string(), v.metadata({ examples: ['J. Austen'] })),
                date: v.pipe(v.string(), v.metadata({ examples: ['1813'] })),
                id: v.pipe(v.number(), v.metadata({ examples: [2] })),
              }),
            ),
          ),
          v.metadata({ examples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocuments: t.procedure
    .input(
      v.object({
        primaryKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
        body: v.pipe(
          v.array(
            v.partial(
              v.object({
                author: v.pipe(v.string(), v.metadata({ examples: ['Jane Austen'] })),
                genre: v.pipe(v.string(), v.metadata({ examples: ['romance'] })),
                id: v.pipe(v.number(), v.metadata({ examples: [2] })),
                price: v.pipe(v.number(), v.metadata({ examples: [3.5] })),
                title: v.pipe(v.string(), v.metadata({ examples: ['Pride and Prejudice'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  author: 'Jane Austen',
                  genre: 'romance',
                  id: 2,
                  price: 3.5,
                  title: 'Pride and Prejudice',
                },
                {
                  author: 'Antoine de Saint-Exupéry',
                  genre: 'adventure',
                  id: 456,
                  price: 10,
                  title: 'Le Petit Prince',
                },
                {
                  author: 'Lewis Carroll',
                  genre: 'fantasy',
                  id: 1,
                  price: 25.99,
                  title: 'Alice In Wonderland',
                },
                { author: 'J. R. R. Tolkien', genre: 'fantasy', id: 1344, title: 'The Hobbit' },
                {
                  author: 'J. K. Rowling',
                  genre: 'fantasy',
                  id: 4,
                  title: 'Harry Potter and the Half-Blood Prince',
                },
                { author: 'Douglas Adams', id: 42, title: "The Hitchhiker's Guide to the Galaxy" },
              ],
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksDocuments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksDocuments1: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksDocuments2: t.procedure
    .input(v.partial(v.object({ fields: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocumentsDeleteBatch: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        v.metadata({ examples: [[1, 2]] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.metadata({ examples: ['prinec'] })),
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          attributesToRetrieve: v.pipe(v.string(), v.metadata({ examples: ['title,author'] })),
          attributesToCrop: v.pipe(v.string(), v.metadata({ examples: ['title'] })),
          attributesToHighlight: v.pipe(v.string(), v.metadata({ examples: ['*'] })),
          cropLength: v.pipe(v.string(), v.metadata({ examples: ['5'] })),
          cropMarker: v.pipe(v.string(), v.metadata({ examples: ['[...]'] })),
          filter: v.pipe(v.string(), v.metadata({ examples: ['genre="fantasy"'] })),
          showMatchesPosition: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          facets: v.pipe(v.string(), v.metadata({ examples: ['genre'] })),
          sort: v.pipe(v.string(), v.metadata({ examples: ['price'] })),
          highlightPreTag: v.pipe(v.string(), v.metadata({ examples: ['<mark>'] })),
          highlightPostTag: v.pipe(v.string(), v.metadata({ examples: ['</mark>'] })),
          matchingStrategy: v.pipe(v.string(), v.metadata({ examples: ['all'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          hitsPerPage: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksSearch: t.procedure
    .input(
      v.partial(
        v.object({
          attributesToHighlight: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
            v.metadata({ examples: [['title']] }),
          ),
          q: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettings: t.procedure
    .input(
      v.partial(
        v.object({
          displayedAttributes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
            v.metadata({ examples: [['title', 'author', 'genre', 'price']] }),
          ),
          filterableAttributes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
            v.metadata({ examples: [['genre', 'price']] }),
          ),
          searchableAttributes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
            v.metadata({ examples: [['title', 'author']] }),
          ),
          sortableAttributes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
            v.metadata({ examples: [['price']] }),
          ),
          stopWords: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['of'] }))),
            v.metadata({ examples: [['of', 'the']] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsDisplayedAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsDisplayedAttributes: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title']] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsDisplayedAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsDistinctAttribute: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsDistinctAttribute: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsDistinctAttribute: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsFaceting: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsFaceting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettingsFaceting: t.procedure
    .input(
      v.partial(
        v.object({ maxValuesPerFacet: v.pipe(v.number(), v.metadata({ examples: [3000] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsFilterableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsFilterableAttributes: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
        v.metadata({ examples: [['genre']] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsFilterableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsPagination: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsPagination: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettingsPagination: t.procedure
    .input(
      v.partial(v.object({ maxTotalHits: v.pipe(v.number(), v.metadata({ examples: [2000] })) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsRankingRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsRankingRules: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['typo'] }))),
        v.metadata({ examples: [['typo']] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsRankingRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsSearchableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsSearchableAttributes: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['title'] }))),
        v.metadata({ examples: [['title', 'author']] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsSearchableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsSortableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsSortableAttributes: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['price'] }))),
        v.metadata({ examples: [['price']] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsSortableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsStopWords: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
        v.metadata({ examples: [['the']] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksSettingsStopWords: t.procedure
    .input(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['the'] }))),
        v.metadata({ examples: [['the', 'of']] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsStopWords: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsSynonyms: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsSynonyms: t.procedure
    .input(
      v.partial(
        v.object({
          'harry potter': v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['hp'] }))),
            v.metadata({ examples: [['hp']] }),
          ),
          hp: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['harry potter'] }))),
            v.metadata({ examples: [['harry potter']] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsSynonyms: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsTypoTolerance: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteIndexesBooksSettingsTypoTolerance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIndexesBooksSettingsTypoTolerance: t.procedure
    .input(
      v.partial(
        v.object({
          disableOnAttributes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['genre'] }))),
            v.metadata({ examples: [['genre']] }),
          ),
          disableOnWords: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Prince'] }))),
            v.metadata({ examples: [['Prince']] }),
          ),
          minWordSizeForTypos: v.partial(
            v.object({
              oneTypo: v.pipe(v.number(), v.metadata({ examples: [2] })),
              twoTypos: v.pipe(v.number(), v.metadata({ examples: [11] })),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksStats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexesSwapIndexes: t.procedure
    .input(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              indexes: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
                v.metadata({ examples: [['books', 'books_temp']] }),
              ),
            }),
          ),
        ),
        v.metadata({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
