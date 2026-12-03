import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionListTagsForResource = os
  .route({
    method: 'GET',
    path: '/#Action=ListTagsForResource',
    description: 'Lists all tags on an Amazon DocumentDB resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceName: z.string(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ListTagsForResource'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#Action=ListTagsForResource',
    description: 'Lists all tags on an Amazon DocumentDB resource.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
