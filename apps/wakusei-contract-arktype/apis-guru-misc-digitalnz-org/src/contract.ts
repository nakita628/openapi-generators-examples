import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        format: type("'json' | 'xml'"),
        'text?': type('string'),
        'and[category][]?': type.enumerated(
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
        ),
        'and[content_partner][]?': type('string'),
        'and[primary_collection][]?': type('string'),
        'and[collection][]?': type('string'),
        'and[usage][]?': type(
          "'Share' | 'Modify' | 'Use commercially' | 'All rights reserved' | 'Unknown'",
        ),
        'and[subject][]?': type('string'),
        'and[dc_type][]?': type('string'),
        'and[format][]?': type('string'),
        'and[placename][]?': type('string'),
        'and[creator][]?': type('string'),
        'and[title][]?': type('string'),
        'and[date]?': type('string'),
        'and[year]?': type('string'),
        'and[decade]?': type('string'),
        'and[century]?': type('string'),
        'without[{filter_field}]?': type('string'),
        'and[or][{filter_field}][]?': type('string'),
        'and[is_commercial_use]?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'and[has_large_thumbnail_url]?': type("'Y'"),
        'and[has_lat_lng]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'geo_bbox?': type('string'),
        'fields?': type('string'),
        'sort?': type("'syndication_date' | 'date'"),
        'direction?': type("'asc' | 'desc'"),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'facets?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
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
              ),
            ).array(),
          ),
        ),
        'facets_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'facets_per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 350'),
        'exclude_filters_from_facets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'facets?': type({ '[string]': type({ '[string]': 'number.integer' }) }).describe(
          'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
        ),
        'page?': type('number.integer').describe('Current page.'),
        'per_page?': type('number.integer').describe(
          'Requested amount of records shown per page of results.',
        ),
        'records?': type(RecordSchema).array(),
        'request_url?': type('string').describe('The URL of current page of results.'),
        'result_count?': type('number.integer').describe(
          'Total number of matching search results.',
        ),
      }),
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
      type({
        record_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        format: type("'json' | 'xml'"),
        'fields?': type('string'),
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
      type({
        record_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        format: type("'json' | 'xml'"),
        'fields?': type('string'),
        'mlt_fields?': type('string'),
        'filtering?': type('string'),
      }),
    )
    .output(
      type({
        'page?': type('number.integer').describe('Current page.'),
        'per_page?': type('number.integer').describe(
          'Requested amount of records shown per page of results.',
        ),
        'records?': type(RecordSchema).array(),
        'request_url?': type('string').describe('The URL of current page of results.'),
        'result_count?': type('number.integer').describe(
          'Total number of matching search results.',
        ),
      }),
    ),
}
