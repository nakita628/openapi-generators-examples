import { os } from '@orpc/server'
import * as v from 'valibot'
import { MediaSegmentDtoQueryResultSchema, MediaSegmentTypeSchema } from '../components'

export const getMediaSegmentsItemId = os
  .route({
    method: 'GET',
    path: '/MediaSegments/{itemId}',
    tags: ['MediaSegment'],
    summary: 'Gets all media segments based on an itemId.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeSegmentTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MediaSegmentTypeSchema),
        ),
      ),
    }),
  )
  .output(MediaSegmentDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
