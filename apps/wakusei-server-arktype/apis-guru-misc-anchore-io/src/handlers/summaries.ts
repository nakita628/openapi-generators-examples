import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'image_status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'active' | 'deleting'").array(),
        ),
      ),
    }),
  )
  .output(AnchoreImageTagSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
