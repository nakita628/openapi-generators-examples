import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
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
    .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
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
    .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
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
      v.object({
        featureId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        fromDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        toDate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name')),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        days: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name')),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name')),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        bbox: v.string(),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name')),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        featurePoint: v.string(),
        distance: v.string(),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(v.optional(v.picklist(['name', 'featureType', 'decisionDate']), 'name')),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(
          v.optional(v.picklist(['relevance', 'name', 'featureType', 'decisionDate']), 'relevance'),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(
          v.optional(v.picklist(['relevance', 'name', 'featureType', 'decisionDate']), 'relevance'),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv']), 'json'),
        name: v.string(),
        exactSpelling: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        featureClass: v.optional(v.optional(v.string(), '*')),
        featureCategory: v.optional(v.optional(v.string(), '*')),
        featureType: v.optional(v.optional(v.string(), '*')),
        sortBy: v.optional(
          v.optional(v.picklist(['relevance', 'name', 'featureType', 'decisionDate']), 'relevance'),
        ),
        outputSRS: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [4326, 4269, 3005, 3857, 26907, 26908, 26909, 26910, 26911],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(4326),
                  v.literal(4269),
                  v.literal(3005),
                  v.literal(3857),
                  v.literal(26907),
                  v.literal(26908),
                  v.literal(26909),
                  v.literal(26910),
                  v.literal(26911),
                ]),
              ),
              '4326',
            ),
            v.metadata({ default: 4326 }),
          ),
        ),
        embed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        outputStyle: v.optional(v.optional(v.picklist(['summary', 'detail']), 'summary')),
        itemsPerPage: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        nameId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        outputFormat: v.optional(v.picklist(['json', 'xml', 'kml', 'csv', 'html']), 'json'),
      }),
    ),
}
