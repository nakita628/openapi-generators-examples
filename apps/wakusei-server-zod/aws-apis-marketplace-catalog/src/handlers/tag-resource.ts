import { os } from '@orpc/server'
import * as z from 'zod'
import { TagResourceResponseSchema, TagSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/TagResource',
    description:
      'Tags a resource (either an <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#catalog-api-entities">entity</a> or <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/welcome.html#working-with-change-sets">change set</a>).',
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
            'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
        }),
      Tags: z
        .array(TagSchema)
        .min(1)
        .max(200)
        .meta({
          description:
            'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
