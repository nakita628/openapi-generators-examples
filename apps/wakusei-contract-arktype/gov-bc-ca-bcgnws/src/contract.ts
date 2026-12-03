import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
    .input(type({ outputFormat: type("'json' | 'xml'") })),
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
    .input(type({ outputFormat: type("'json' | 'xml'") })),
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
    .input(type({ outputFormat: type("'json' | 'xml'") })),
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
      type({
        featureId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ outputFormat: type("'json' | 'xml'") })),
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
      type({
        nameId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        outputFormat: type("'json' | 'xml' | 'kml' | 'csv' | 'html'"),
      }),
    ),
}
