import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ResourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
        ),
      ),
      Tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
        v.description(
          'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
