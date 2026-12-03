import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        chapterNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        startLetter: z.string().exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        indexTermId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
    .output(z.array(ErskineMayPartSchema)),
  getApiPartPartNumber: oc
    .route({
      method: 'GET',
      path: '/api/Part/{partNumber}',
      tags: ['Part'],
      summary: 'Returns a part by part number.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        searchTerm: z.string(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
    .input(z.object({ reference: z.string() }))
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
      z.object({
        searchTerm: z.string(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        searchTerm: z.string(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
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
      z.object({
        sectionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        sectionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        step: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ErskineMaySectionOverviewSchema),
}
