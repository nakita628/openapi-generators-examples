import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ErskineMayChapterOverviewSchema,
  ErskineMayIndexTermSchema,
  ErskineMayIndexTermSearchResultErskineMaySearchSchema,
  ErskineMayParagraphSearchResultErskineMaySearchSchema,
  ErskineMayPartSchema,
  ErskineMaySectionDetailSchema,
  ErskineMaySectionOverviewSchema,
  ErskineMaySectionSearchResultErskineMaySearchSchema,
} from '../components'

export const getApiChapterChapterNumber = os
  .route({
    method: 'GET',
    path: '/api/Chapter/{chapterNumber}',
    tags: ['Chapter'],
    summary: 'Returns a single chapter overview by chapter number.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      chapterNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ErskineMayChapterOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIndexTermBrowse = os
  .route({
    method: 'GET',
    path: '/api/IndexTerm/browse',
    tags: ['IndexTerm'],
    summary: 'Returns a list of index terms by start letter.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      startLetter: v.optional(v.string()),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiIndexTermIndexTermId = os
  .route({
    method: 'GET',
    path: '/api/IndexTerm/{indexTermId}',
    tags: ['IndexTerm'],
    summary: 'Returns an index term by id.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      indexTermId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ErskineMayIndexTermSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPart = os
  .route({
    method: 'GET',
    path: '/api/Part',
    tags: ['Part'],
    summary: 'Returns a list of all parts.',
    successDescription: 'Success',
  })
  .output(v.array(ErskineMayPartSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPartPartNumber = os
  .route({
    method: 'GET',
    path: '/api/Part/{partNumber}',
    tags: ['Part'],
    summary: 'Returns a part by part number.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      partNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ErskineMayPartSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSearchIndexTermSearchResultsSearchTerm = os
  .route({
    method: 'GET',
    path: '/api/Search/IndexTermSearchResults/{searchTerm}',
    tags: ['Search'],
    summary: 'Returns a list of index terms which contain the search term.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      searchTerm: v.string(),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSearchParagraphReference = os
  .route({
    method: 'GET',
    path: '/api/Search/Paragraph/{reference}',
    tags: ['Search'],
    summary: 'Returns a section overview by reference.',
    successDescription: 'Success',
  })
  .input(v.object({ reference: v.string() }))
  .output(ErskineMaySectionOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSearchParagraphSearchResultsSearchTerm = os
  .route({
    method: 'GET',
    path: '/api/Search/ParagraphSearchResults/{searchTerm}',
    tags: ['Search'],
    summary: 'Returns a list of paragraphs which contain the search term.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      searchTerm: v.string(),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(ErskineMayParagraphSearchResultErskineMaySearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSearchSectionSearchResultsSearchTerm = os
  .route({
    method: 'GET',
    path: '/api/Search/SectionSearchResults/{searchTerm}',
    tags: ['Search'],
    summary: 'Returns a list of sections which contain the search term.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      searchTerm: v.string(),
      skip: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(ErskineMaySectionSearchResultErskineMaySearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSectionSectionId = os
  .route({
    method: 'GET',
    path: '/api/Section/{sectionId}',
    tags: ['Section'],
    summary: 'Returns a section by section id.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sectionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ErskineMaySectionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSectionSectionIdStep = os
  .route({
    method: 'GET',
    path: '/api/Section/{sectionId},{step}',
    tags: ['Section'],
    summary: 'Returns a section overview by section id and step.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sectionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      step: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ErskineMaySectionOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
