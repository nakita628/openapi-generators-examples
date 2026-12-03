import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure
    .input(
      z.object({
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexes: t.procedure
    .input(
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['number'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['books'] })
          .exactOptional(),
      }),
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
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['title'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksDocuments: t.procedure
    .input(
      z.object({
        limit: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        fields: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksDocuments: t.procedure
    .input(
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
        body: z
          .array(
            z.object({
              author: z
                .string()
                .meta({ examples: ['J. Austen'] })
                .exactOptional(),
              date: z
                .string()
                .meta({ examples: ['1813'] })
                .exactOptional(),
              id: z
                .number()
                .meta({ examples: [2] })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ author: 'J. Austen', date: '1813', id: 2 }]] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocuments: t.procedure
    .input(
      z.object({
        primaryKey: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
        body: z
          .array(
            z.object({
              author: z
                .string()
                .meta({ examples: ['Jane Austen'] })
                .exactOptional(),
              genre: z
                .string()
                .meta({ examples: ['romance'] })
                .exactOptional(),
              id: z
                .number()
                .meta({ examples: [2] })
                .exactOptional(),
              price: z
                .number()
                .meta({ examples: [3.5] })
                .exactOptional(),
              title: z
                .string()
                .meta({ examples: ['Pride and Prejudice'] })
                .exactOptional(),
            }),
          )
          .meta({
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
    .input(
      z.object({
        fields: z
          .string()
          .meta({ examples: ['id'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksDocumentsDeleteBatch: t.procedure
    .input(z.array(z.number().meta({ examples: [1] })).meta({ examples: [[1, 2]] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSearch: t.procedure
    .input(
      z.object({
        q: z
          .string()
          .meta({ examples: ['prinec'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        attributesToRetrieve: z
          .string()
          .meta({ examples: ['title,author'] })
          .exactOptional(),
        attributesToCrop: z
          .string()
          .meta({ examples: ['title'] })
          .exactOptional(),
        attributesToHighlight: z
          .string()
          .meta({ examples: ['*'] })
          .exactOptional(),
        cropLength: z
          .string()
          .meta({ examples: ['5'] })
          .exactOptional(),
        cropMarker: z
          .string()
          .meta({ examples: ['[...]'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['genre="fantasy"'] })
          .exactOptional(),
        showMatchesPosition: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        facets: z
          .string()
          .meta({ examples: ['genre'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['price'] })
          .exactOptional(),
        highlightPreTag: z
          .string()
          .meta({ examples: ['<mark>'] })
          .exactOptional(),
        highlightPostTag: z
          .string()
          .meta({ examples: ['</mark>'] })
          .exactOptional(),
        matchingStrategy: z
          .string()
          .meta({ examples: ['all'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['2'] })
          .exactOptional(),
        hitsPerPage: z
          .string()
          .meta({ examples: ['50'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesBooksSearch: t.procedure
    .input(
      z.object({
        attributesToHighlight: z
          .array(z.string().meta({ examples: ['title'] }))
          .meta({ examples: [['title']] })
          .exactOptional(),
        q: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
      }),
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
      z.object({
        displayedAttributes: z
          .array(z.string().meta({ examples: ['title'] }))
          .meta({ examples: [['title', 'author', 'genre', 'price']] })
          .exactOptional(),
        filterableAttributes: z
          .array(z.string().meta({ examples: ['genre'] }))
          .meta({ examples: [['genre', 'price']] })
          .exactOptional(),
        searchableAttributes: z
          .array(z.string().meta({ examples: ['title'] }))
          .meta({ examples: [['title', 'author']] })
          .exactOptional(),
        sortableAttributes: z
          .array(z.string().meta({ examples: ['price'] }))
          .meta({ examples: [['price']] })
          .exactOptional(),
        stopWords: z
          .array(z.string().meta({ examples: ['of'] }))
          .meta({ examples: [['of', 'the']] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsDisplayedAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsDisplayedAttributes: t.procedure
    .input(z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title']] }))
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
      z.object({
        maxValuesPerFacet: z
          .number()
          .meta({ examples: [3000] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsFilterableAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsFilterableAttributes: t.procedure
    .input(z.array(z.string().meta({ examples: ['genre'] })).meta({ examples: [['genre']] }))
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
      z.object({
        maxTotalHits: z
          .number()
          .meta({ examples: [2000] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksSettingsRankingRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIndexesBooksSettingsRankingRules: t.procedure
    .input(z.array(z.string().meta({ examples: ['typo'] })).meta({ examples: [['typo']] }))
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
      z.array(z.string().meta({ examples: ['title'] })).meta({ examples: [['title', 'author']] }),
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
    .input(z.array(z.string().meta({ examples: ['price'] })).meta({ examples: [['price']] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesBooksSettingsSortableAttributes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexesBooksSettingsStopWords: t.procedure
    .input(z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the']] }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesBooksSettingsStopWords: t.procedure
    .input(z.array(z.string().meta({ examples: ['the'] })).meta({ examples: [['the', 'of']] }))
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
      z.object({
        'harry potter': z
          .array(z.string().meta({ examples: ['hp'] }))
          .meta({ examples: [['hp']] })
          .exactOptional(),
        hp: z
          .array(z.string().meta({ examples: ['harry potter'] }))
          .meta({ examples: [['harry potter']] })
          .exactOptional(),
      }),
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
      z.object({
        disableOnAttributes: z
          .array(z.string().meta({ examples: ['genre'] }))
          .meta({ examples: [['genre']] })
          .exactOptional(),
        disableOnWords: z
          .array(z.string().meta({ examples: ['Prince'] }))
          .meta({ examples: [['Prince']] })
          .exactOptional(),
        minWordSizeForTypos: z
          .object({
            oneTypo: z
              .number()
              .meta({ examples: [2] })
              .exactOptional(),
            twoTypos: z
              .number()
              .meta({ examples: [11] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesBooksStats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexesSwapIndexes: t.procedure
    .input(
      z
        .array(
          z.object({
            indexes: z
              .array(z.string().meta({ examples: ['books'] }))
              .meta({ examples: [['books', 'books_temp']] })
              .exactOptional(),
          }),
        )
        .meta({ examples: [[{ indexes: ['books', 'books_temp'] }]] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
