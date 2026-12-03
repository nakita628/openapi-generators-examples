import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema } from '../components'

export const getTagsArn = os
  .route({
    method: 'GET',
    path: '/tags#arn',
    description: 'Lists the tags applied to an Amazon Chime SDK meeting resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      arn: z
        .string()
        .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .min(1)
        .max(1024),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
