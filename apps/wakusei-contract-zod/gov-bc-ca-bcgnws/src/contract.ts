import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getFeatureCategories: oc
    .route({
      method: 'GET',
      path: '/featureCategories',
      tags: ['feature taxonomy'],
      summary: 'Get all feature categories',
      description:
        'Gets a list of all feature categories used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
      successDescription: 'A list of feature categories',
    })
    .input(z.object({ outputFormat: z.enum(['json', 'xml']).default('json') })),
  getFeatureClasses: oc
    .route({
      method: 'GET',
      path: '/featureClasses',
      tags: ['feature taxonomy'],
      summary: 'Get all feature classes',
      description:
        'Gets a list of all feature classes used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
      successDescription: 'A list of feature classes',
    })
    .input(z.object({ outputFormat: z.enum(['json', 'xml']).default('json') })),
  getFeatureTypes: oc
    .route({
      method: 'GET',
      path: '/featureTypes',
      tags: ['feature taxonomy'],
      summary: 'Get all feature types',
      description:
        'Gets a list of all feature types used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
      successDescription: 'A list of feature types',
    })
    .input(z.object({ outputFormat: z.enum(['json', 'xml']).default('json') })),
  getFeaturesFeatureId: oc
    .route({
      method: 'GET',
      path: '/features/{featureId}',
      tags: ['feature'],
      summary: 'Get a feature by its featureId',
      description: 'Get information about the geographical feature with the specified featureId.',
      successDescription:
        'Information about the feature with the specified featureId (XML format only)',
    })
    .input(
      z.object({
        featureId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getNameAuthorities: oc
    .route({
      method: 'GET',
      path: '/nameAuthorities',
      tags: ['name authority'],
      summary: 'Get all name authorities',
      description:
        'Gets a list of all name authorities responsible for naming decisions of the geographical names in the BC Geographical Names Information System (BCGNIS)',
      successDescription: 'A list of name authorities',
    })
    .input(z.object({ outputFormat: z.enum(['json', 'xml']).default('json') })),
  getNamesChanges: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesDecisionsRecent: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesDecisionsYear: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesInside: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesNear: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesNotOfficialSearch: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesOfficialSearch: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesSearch: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getNamesNameIdOutputFormat: oc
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
    ),
}
