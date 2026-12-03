import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

export const getTagsArn = os
  .route({
    method: 'GET',
    path: '/tags#arn',
    description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.string(),
        v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(1024),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
