import { os } from '@orpc/server'
import * as z from 'zod'
import { AnchoreImageTagSummaryListSchema } from '../components'

export const getSummariesImagetags = os
  .route({
    method: 'GET',
    path: '/summaries/imagetags',
    tags: ['Summaries'],
    summary: 'List all visible image digests and tags',
    description: 'List all image tags visible to the user',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      image_status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['all', 'active', 'deleting'])),
            )
            .default(['active']),
        )
        .exactOptional(),
    }),
  )
  .output(AnchoreImageTagSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
