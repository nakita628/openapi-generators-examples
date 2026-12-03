import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const postUntagResource = os
  .route({
    method: 'POST',
    path: '/UntagResource',
    description:
      'Removes a tag or list of tags from a resource (either an <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#catalog-api-entities">entity</a> or <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets">change set</a>).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z
        .string()
        .regex(
          /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
        )
        .min(1)
        .max(255)
        .meta({
          description:
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
        }),
      TagKeys: z
        .array(TagKeySchema)
        .min(1)
        .max(200)
        .meta({
          description:
            'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
        }),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
