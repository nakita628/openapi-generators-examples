import { os } from '@orpc/server'
import * as z from 'zod'
import { MediaSegmentDtoQueryResultSchema, MediaSegmentTypeSchema } from '../components'

export const getMediaSegmentsItemId = os
  .route({
    method: 'GET',
    path: '/MediaSegments/{itemId}',
    tags: ['MediaSegment'],
    summary: 'Gets all media segments based on an itemId.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      includeSegmentTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaSegmentTypeSchema),
        )
        .exactOptional(),
    }),
  )
  .output(MediaSegmentDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
