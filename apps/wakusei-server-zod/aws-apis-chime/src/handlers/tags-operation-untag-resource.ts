import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema } from '../components'

export const postTagsOperationUntagResource = os
  .route({
    method: 'POST',
    path: '/tags#operation=untag-resource',
    description: 'Untags the specified tags from the specified Amazon Chime SDK meeting resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      operation: z.literal('untag-resource'),
      ResourceARN: z
        .string()
        .regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/)
        .min(1)
        .max(1024)
        .meta({ description: 'The resource ARN.' }),
      TagKeys: z.array(TagKeySchema).min(1).max(50).meta({ description: 'The tag keys.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
