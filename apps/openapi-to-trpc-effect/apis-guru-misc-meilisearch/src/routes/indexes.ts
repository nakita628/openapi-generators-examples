import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['number'] }),
          ),
          uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['books'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['title'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          fields: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
          body: Schema.Array(
            Schema.Struct({
              author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['J. Austen'] }),
              ),
              date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1813'] })),
              id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
            }),
          ).annotate({ jsonSchemaExamples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryKey: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
          body: Schema.Array(
            Schema.Struct({
              author: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Jane Austen'] }),
              ),
              genre: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['romance'] }),
              ),
              id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
              price: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3.5] })),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Pride and Prejudice'] }),
              ),
            }),
          ).annotate({
            jsonSchemaExamples: [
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
        }),
      ),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['id'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocumentsDeleteBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [1] })).annotate({
          jsonSchemaExamples: [[1, 2]],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['prinec'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          attributesToRetrieve: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['title,author'] }),
          ),
          attributesToCrop: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['title'] }),
          ),
          attributesToHighlight: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['*'] }),
          ),
          cropLength: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5'] })),
          cropMarker: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['[...]'] })),
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['genre="fantasy"'] }),
          ),
          showMatchesPosition: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          facets: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['price'] })),
          highlightPreTag: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<mark>'] }),
          ),
          highlightPostTag: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['</mark>'] }),
          ),
          matchingStrategy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['all'] }),
          ),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
          hitsPerPage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributesToHighlight: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
              jsonSchemaExamples: [['title']],
            }),
          ),
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayedAttributes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
              jsonSchemaExamples: [['title', 'author', 'genre', 'price']],
            }),
          ),
          filterableAttributes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
              jsonSchemaExamples: [['genre', 'price']],
            }),
          ),
          searchableAttributes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
              jsonSchemaExamples: [['title', 'author']],
            }),
          ),
          sortableAttributes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['price'] })).annotate({
              jsonSchemaExamples: [['price']],
            }),
          ),
          stopWords: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['of'] })).annotate({
              jsonSchemaExamples: [['of', 'the']],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title']],
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxValuesPerFacet: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [3000] }),
          ),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
          jsonSchemaExamples: [['genre']],
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxTotalHits: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2000] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsRankingRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsRankingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['typo'] })).annotate({
          jsonSchemaExamples: [['typo']],
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['title'] })).annotate({
          jsonSchemaExamples: [['title', 'author']],
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['price'] })).annotate({
          jsonSchemaExamples: [['price']],
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
          jsonSchemaExamples: [['the']],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksSettingsStopWords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['the'] })).annotate({
          jsonSchemaExamples: [['the', 'of']],
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'harry potter': Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['hp'] })).annotate({
              jsonSchemaExamples: [['hp']],
            }),
          ),
          hp: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['harry potter'] })).annotate(
              { jsonSchemaExamples: [['harry potter']] },
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disableOnAttributes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['genre'] })).annotate({
              jsonSchemaExamples: [['genre']],
            }),
          ),
          disableOnWords: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Prince'] })).annotate({
              jsonSchemaExamples: [['Prince']],
            }),
          ),
          minWordSizeForTypos: Schema.optionalKey(
            Schema.Struct({
              oneTypo: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
              twoTypos: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [11] })),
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
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            indexes: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['books'] })).annotate({
                jsonSchemaExamples: [['books', 'books_temp']],
              }),
            ),
          }),
        ).annotate({ jsonSchemaExamples: [[{ indexes: ['books', 'books_temp'] }]] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
