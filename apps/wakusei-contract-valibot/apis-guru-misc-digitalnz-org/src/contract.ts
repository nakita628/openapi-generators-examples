import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { RecordSchema } from './components'

export const contract = {
  getRecordsFormat: oc
    .route({
      method: 'GET',
      path: '/records.{format}',
      tags: ['API calls'],
      summary: 'Run queries against DigitalNZ metadata search service.',
      description:
        'This is the main search endpoint allowing queries against the records database.',
      successDescription: 'search results matching criteria',
    })
    .input(
      v.object({
        format: v.picklist(['json', 'xml']),
        text: v.optional(v.string()),
        'and[category][]': v.optional(
          v.picklist([
            'Newspapers',
            'Images',
            'Books',
            'Articles',
            'Journals',
            'Archives',
            'Audio',
            'Other',
            'Manuscripts',
            'Reference sources',
            'Research papers',
            'Videos',
            'Music Score',
            'Groups',
            'Data',
            'Websites',
            'Sets',
          ]),
        ),
        'and[content_partner][]': v.optional(v.string()),
        'and[primary_collection][]': v.optional(v.string()),
        'and[collection][]': v.optional(v.string()),
        'and[usage][]': v.optional(
          v.picklist(['Share', 'Modify', 'Use commercially', 'All rights reserved', 'Unknown']),
        ),
        'and[subject][]': v.optional(v.string()),
        'and[dc_type][]': v.optional(v.string()),
        'and[format][]': v.optional(v.string()),
        'and[placename][]': v.optional(v.string()),
        'and[creator][]': v.optional(v.string()),
        'and[title][]': v.optional(v.string()),
        'and[date]': v.optional(v.string()),
        'and[year]': v.optional(v.string()),
        'and[decade]': v.optional(v.string()),
        'and[century]': v.optional(v.string()),
        'without[{filter_field}]': v.optional(v.string()),
        'and[or][{filter_field}][]': v.optional(v.string()),
        'and[is_commercial_use]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'and[has_large_thumbnail_url]': v.optional(v.literal('Y')),
        'and[has_lat_lng]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.union([v.literal(true), v.literal(false)]),
          ),
        ),
        geo_bbox: v.optional(v.string()),
        fields: v.optional(v.string()),
        sort: v.optional(v.picklist(['syndication_date', 'date'])),
        direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        facets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'category',
                'content_partner',
                'display_collection',
                'collection',
                'creator',
                'placename',
                'date',
                'year',
                'decade',
                'century',
                'language',
                'rights',
                'usage',
                'copyright',
                'subject',
                'format',
                'dc_type',
              ]),
            ),
          ),
        ),
        facets_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        facets_per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 350 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(350),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        exclude_filters_from_facets: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          facets: v.pipe(
            v.record(v.string(), v.record(v.string(), v.pipe(v.number(), v.integer()))),
            v.description(
              'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
            ),
            v.metadata({
              examples: [
                {
                  display_collection: {
                    'Canterbury Museum': 39109,
                    'Figure.NZ': 40185,
                    'Napier Public Libraries': 39343,
                  },
                  year: { '1997': 4, '1998': 10, '1999': 16 },
                },
              ],
            }),
          ),
          page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current page.'),
            v.metadata({ examples: [3] }),
          ),
          per_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Requested amount of records shown per page of results.'),
            v.metadata({ examples: [20] }),
          ),
          records: v.array(RecordSchema),
          request_url: v.pipe(
            v.string(),
            v.description('The URL of current page of results.'),
            v.metadata({
              examples: [
                'https://api.digitalnz.org/v3/records.json?per_page=10&facets_per_page=100&facets=category&text=Wainuiomata',
              ],
            }),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of matching search results.'),
            v.metadata({ examples: [8190] }),
          ),
        }),
      ),
    ),
  getRecordsRecordIdFormat: oc
    .route({
      method: 'GET',
      path: '/records/{record_id}.{format}',
      tags: ['API calls'],
      summary: 'View metadata associated with a single record.',
      description:
        'If you know its `record_id` you can use this endpoint to view all metadata associated with that specific record.\n',
      successDescription: 'ok',
    })
    .input(
      v.object({
        record_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xml']),
        fields: v.optional(v.string()),
      }),
    )
    .output(RecordSchema),
  getRecordsRecordIdMoreLikeThisFormat: oc
    .route({
      method: 'GET',
      path: '/records/{record_id}/more_like_this.{format}',
      tags: ['API calls'],
      summary: 'The "More Like This" call returns similar records to the specified ID.\n',
      description:
        'This feature returns a set of search results that are similar (ie have similar metadata) to a specific record.\n',
      successDescription: 'ok',
    })
    .input(
      v.object({
        record_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xml']),
        fields: v.optional(v.string()),
        mlt_fields: v.optional(v.string()),
        filtering: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current page.'),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Requested amount of records shown per page of results.'),
            v.metadata({ examples: [5] }),
          ),
          records: v.array(RecordSchema),
          request_url: v.pipe(
            v.string(),
            v.description('The URL of current page of results.'),
            v.metadata({
              examples: [
                'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
              ],
            }),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of matching search results.'),
            v.metadata({ examples: [1907] }),
          ),
        }),
      ),
    ),
}
