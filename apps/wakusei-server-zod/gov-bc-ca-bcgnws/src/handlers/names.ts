import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      fromDate: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      toDate: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      days: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(30),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      bbox: z.string(),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      featurePoint: z.string(),
      distance: z.string(),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      name: z.string(),
      exactSpelling: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z
        .enum(['relevance', 'name', 'featureType', 'decisionDate'])
        .default('relevance')
        .exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      name: z.string(),
      exactSpelling: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z
        .enum(['relevance', 'name', 'featureType', 'decisionDate'])
        .default('relevance')
        .exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
      name: z.string(),
      exactSpelling: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
      featureClass: z.string().default('*').exactOptional(),
      featureCategory: z.string().default('*').exactOptional(),
      featureType: z.string().default('*').exactOptional(),
      sortBy: z
        .enum(['relevance', 'name', 'featureType', 'decisionDate'])
        .default('relevance')
        .exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(3857),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      embed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .exactOptional(),
      outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
      itemsPerPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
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
    z.object({
      nameId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      outputFormat: z.enum(['json', 'xml', 'kml', 'csv', 'html']).default('json'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
