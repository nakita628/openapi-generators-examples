import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      record_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      format: type("'json' | 'xml'"),
      'fields?': type('string'),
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
      'result_count?': type('number.integer').describe('Total number of matching search results.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
