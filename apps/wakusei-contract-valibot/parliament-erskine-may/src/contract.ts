import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiChapterChapterNumber: oc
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
    .output(ErskineMayChapterOverviewSchema),
  getApiIndexTermBrowse: oc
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
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
  getApiIndexTermIndexTermId: oc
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
    .output(ErskineMayIndexTermSchema),
  getApiPart: oc
    .route({
      method: 'GET',
      path: '/api/Part',
      tags: ['Part'],
      summary: 'Returns a list of all parts.',
      successDescription: 'Success',
    })
    .output(v.array(ErskineMayPartSchema)),
  getApiPartPartNumber: oc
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
    .output(ErskineMayPartSchema),
  getApiSearchIndexTermSearchResultsSearchTerm: oc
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
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema),
  getApiSearchParagraphReference: oc
    .route({
      method: 'GET',
      path: '/api/Search/Paragraph/{reference}',
      tags: ['Search'],
      summary: 'Returns a section overview by reference.',
      successDescription: 'Success',
    })
    .input(v.object({ reference: v.string() }))
    .output(ErskineMaySectionOverviewSchema),
  getApiSearchParagraphSearchResultsSearchTerm: oc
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
    .output(ErskineMayParagraphSearchResultErskineMaySearchSchema),
  getApiSearchSectionSearchResultsSearchTerm: oc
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
    .output(ErskineMaySectionSearchResultErskineMaySearchSchema),
  getApiSectionSectionId: oc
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
    .output(ErskineMaySectionDetailSchema),
  getApiSectionSectionIdStep: oc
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
    .output(ErskineMaySectionOverviewSchema),
}
