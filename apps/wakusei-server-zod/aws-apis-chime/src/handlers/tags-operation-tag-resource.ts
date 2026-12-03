import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const postTagsOperationTagResource = os
  .route({
    method: 'POST',
    path: '/tags#operation=tag-resource',
    description: 'Applies the specified tags to the specified Amazon Chime SDK meeting resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      operation: z.literal('tag-resource'),
      ResourceARN: z
        .string()
        .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .min(1)
        .max(1024)
        .meta({ description: 'The resource ARN.' }),
      Tags: z.array(TagSchema).min(1).max(50).meta({ description: 'The tag key-value pairs.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
