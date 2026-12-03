import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCustomEntityTypesResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListCustomEntityTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    description: 'Lists all the custom patterns that have been created.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('A list of key-value pair tags.')),
        ]),
      ),
    }),
  )
  .output(ListCustomEntityTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
