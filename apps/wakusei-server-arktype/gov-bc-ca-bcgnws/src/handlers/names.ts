import { os } from '@orpc/server'
import { type } from 'arktype'

export const getNamesChanges = os
  .route({
    method: 'GET',
    path: '/names/changes',
    tags: ['search', 'name'],
    summary: 'Search for names with metadata changes in a given period',
    description:
      'Search for information about geographical names which have changed most recently within a specified time window.  Changes may include status cupdates and metadata corrections.',
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      fromDate: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      toDate: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesDecisionsRecent = os
  .route({
    method: 'GET',
    path: '/names/decisions/recent',
    tags: ['search', 'name'],
    summary: 'Search for names affected by recent naming decision',
    description:
      "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) within the last X days.",
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesDecisionsYear = os
  .route({
    method: 'GET',
    path: '/names/decisions/year',
    tags: ['search', 'name'],
    summary: 'Search for names affected by naming decisions in a given year',
    description:
      "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) in a given year.",
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesInside = os
  .route({
    method: 'GET',
    path: '/names/inside',
    tags: ['search', 'name'],
    summary: 'Search in a geographic area',
    description:
      'Search for information about geographical names that correspond to features within a geographic bounding box.  Various options and filter parameters are available to refine the search.',
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      bbox: type('string'),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesNear = os
  .route({
    method: 'GET',
    path: '/names/near',
    tags: ['search', 'name'],
    summary: 'Search near to a geographic point',
    description:
      'Search for information about geographical names that correspond to features within a geographic area defined by a centre point and a radius.  Various options and filter parameters are available to refine the search.',
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      featurePoint: type('string'),
      distance: type('string'),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesNotOfficialSearch = os
  .route({
    method: 'GET',
    path: '/names/notOfficial/search',
    tags: ['search', 'name'],
    summary: 'Search by name, limit to unofficial names only',
    description:
      'Search for information about unofficial geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      name: type('string'),
      'exactSpelling?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'relevance' | 'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesOfficialSearch = os
  .route({
    method: 'GET',
    path: '/names/official/search',
    tags: ['search', 'name'],
    summary: 'Search by name, limit to official names only',
    description:
      'Search for information about official geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      name: type('string'),
      'exactSpelling?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'relevance' | 'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesSearch = os
  .route({
    method: 'GET',
    path: '/names/search',
    tags: ['search', 'name'],
    summary: 'Search by name',
    description:
      'Search for information about geographical names by the text of the name itself.  The response will include both official and unofficial names.  Various options and filter parameters are available to refine the search.',
    successDescription: 'A list of names matching the search criteria',
  })
  .input(
    type({
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv'"),
      name: type('string'),
      'exactSpelling?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'featureClass?': type('string'),
      'featureCategory?': type('string'),
      'featureType?': type('string'),
      'sortBy?': type("'relevance' | 'name' | 'featureType' | 'decisionDate'"),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': type("'summary' | 'detail'"),
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNamesNameIdOutputFormat = os
  .route({
    method: 'GET',
    path: '/names/{nameId}.{outputFormat}',
    tags: ['name'],
    summary: 'Get a name by its nameId',
    description: 'Get information about the geographical name with the specified nameId.',
    successDescription: 'Information about the name with the specified nameId',
  })
  .input(
    type({
      nameId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      outputFormat: type("'json' | 'xml' | 'kml' | 'csv' | 'html'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
