import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      chapterNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'startLetter?': type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      indexTermId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .output(type(ErskineMayPartSchema).array())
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
    type({
      partNumber: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      searchTerm: type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ reference: type('string') }))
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
    type({
      searchTerm: type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      searchTerm: type('string'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      sectionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      sectionId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      step: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ErskineMaySectionOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
