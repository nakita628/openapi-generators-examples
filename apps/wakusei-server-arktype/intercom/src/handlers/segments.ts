import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'type?': type('string'),
    }),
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
  .input(
    type({
      segment_id: type('string'),
      'include_count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(SegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
