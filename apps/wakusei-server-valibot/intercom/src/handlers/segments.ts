import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      include_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      type: v.optional(v.string()),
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
    v.object({
      segment_id: v.string(),
      include_count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(SegmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
