import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { RecordSchema } from '../components'

const t = initTRPC.create()

export const recordsFormatRouter = t.router({
  getRecordsFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']),
          text: Schema.optionalKey(Schema.String),
          'and[category][]': Schema.optionalKey(
            Schema.Literals([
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
          'and[content_partner][]': Schema.optionalKey(Schema.String),
          'and[primary_collection][]': Schema.optionalKey(Schema.String),
          'and[collection][]': Schema.optionalKey(Schema.String),
          'and[usage][]': Schema.optionalKey(
            Schema.Literals([
              'Share',
              'Modify',
              'Use commercially',
              'All rights reserved',
              'Unknown',
            ]),
          ),
          'and[subject][]': Schema.optionalKey(Schema.String),
          'and[dc_type][]': Schema.optionalKey(Schema.String),
          'and[format][]': Schema.optionalKey(Schema.String),
          'and[placename][]': Schema.optionalKey(Schema.String),
          'and[creator][]': Schema.optionalKey(Schema.String),
          'and[title][]': Schema.optionalKey(Schema.String),
          'and[date]': Schema.optionalKey(Schema.String),
          'and[year]': Schema.optionalKey(Schema.String),
          'and[decade]': Schema.optionalKey(Schema.String),
          'and[century]': Schema.optionalKey(Schema.String),
          'without[{filter_field}]': Schema.optionalKey(Schema.String),
          'and[or][{filter_field}][]': Schema.optionalKey(Schema.String),
          'and[is_commercial_use]': Schema.optionalKey(Schema.Boolean),
          'and[has_large_thumbnail_url]': Schema.optionalKey(Schema.Literal('Y')),
          'and[has_lat_lng]': Schema.optionalKey(Schema.Literals([true, false])),
          geo_bbox: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['syndication_date', 'date'])),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          facets: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
          facets_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          facets_per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isLessThanOrEqualTo(350),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          exclude_filters_from_facets: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facets: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
            ).annotate({
              description:
                'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
              jsonSchemaExamples: [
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
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Current page.',
              jsonSchemaExamples: [3],
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Requested amount of records shown per page of results.',
              jsonSchemaExamples: [20],
            }),
          ),
          records: Schema.optionalKey(Schema.Array(RecordSchema)),
          request_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of current page of results.',
              jsonSchemaExamples: [
                'https://api.digitalnz.org/v3/records.json?per_page=10&facets_per_page=100&facets=category&text=Wainuiomata',
              ],
            }),
          ),
          result_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of matching search results.',
              jsonSchemaExamples: [8190],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
