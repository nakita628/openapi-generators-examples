import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      record_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['json', 'xml']),
      fields: z.string().exactOptional(),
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
    z.object({
      record_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['json', 'xml']),
      fields: z.string().exactOptional(),
      mlt_fields: z.string().exactOptional(),
      filtering: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      page: z
        .int()
        .meta({ description: 'Current page.', examples: [1] })
        .exactOptional(),
      per_page: z
        .int()
        .meta({
          description: 'Requested amount of records shown per page of results.',
          examples: [5],
        })
        .exactOptional(),
      records: z.array(RecordSchema).exactOptional(),
      request_url: z
        .string()
        .meta({
          description: 'The URL of current page of results.',
          examples: [
            'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
          ],
        })
        .exactOptional(),
      result_count: z
        .int()
        .meta({ description: 'Total number of matching search results.', examples: [1907] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
