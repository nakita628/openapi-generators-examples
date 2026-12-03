import { os } from '@orpc/server'
import { type } from 'arktype'
import { MediaSegmentDtoQueryResultSchema, MediaSegmentTypeSchema } from '../components'

export const getMediaSegmentsItemId = os
  .route({
    method: 'GET',
    path: '/MediaSegments/{itemId}',
    tags: ['MediaSegment'],
    summary: 'Gets all media segments based on an itemId.',
  })
  .input(
    type({
      itemId: type('string.uuid'),
      'includeSegmentTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaSegmentTypeSchema).array(),
      ),
    }),
  )
  .output(MediaSegmentDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
