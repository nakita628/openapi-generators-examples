import { os } from '@orpc/server'
import * as v from 'valibot'
import { RecordSchema } from '../components'

export const getRecordsRecordIdFormat = os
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
  .output(RecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecordsRecordIdMoreLikeThisFormat = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
