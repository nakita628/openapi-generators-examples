import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsOutputSchema, ResourceArnSchema } from '../components'

export const postXAmzTargetSageMakerListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListTags',
    description: 'Returns the tags for the specified SageMaker resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArn: z.intersection(
        ResourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource whose tags you want to retrieve.',
          }),
      ),
    }),
  )
  .output(ListTagsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
