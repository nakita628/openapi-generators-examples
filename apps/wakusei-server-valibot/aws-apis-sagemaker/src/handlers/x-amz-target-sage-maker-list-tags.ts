import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsOutputSchema, ResourceArnSchema } from '../components'

export const postXAmzTargetSageMakerListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTags',
    description: 'Returns the tags for the specified SageMaker resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceArn: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.',
          ),
        ),
      ]),
    }),
  )
  .output(ListTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
