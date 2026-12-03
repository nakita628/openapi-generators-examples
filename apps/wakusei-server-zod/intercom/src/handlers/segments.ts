import { os } from '@orpc/server'
import * as z from 'zod'
import { SegmentListSchema, SegmentSchema } from '../components'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/segments',
    tags: ['Segments'],
    summary: 'List all segments',
    description:
      'You can fetch a list of all segments.\n\nSegment names are returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({ include_count: z.stringbool().exactOptional(), type: z.string().exactOptional() }),
  )
  .output(SegmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSegmentsSegmentId = os
  .route({
    method: 'GET',
    path: '/segments/{segment_id}',
    tags: ['Segments'],
    summary: 'Retrieve a segment',
    description:
      'You can fetch the details of a single segment.\n\nThe segment name is returned HTML-escaped, for example `&` as `&amp;`.\n\nRequires the `read_users_companies` or `write_users_companies` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ segment_id: z.string(), include_count: z.stringbool().exactOptional() }))
  .output(SegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
