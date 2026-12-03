import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      image_status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['all', 'active', 'deleting'])),
            ),
            ['active'],
          ),
        ),
      ),
    }),
  )
  .output(AnchoreImageTagSummaryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
