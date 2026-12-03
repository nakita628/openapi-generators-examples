import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListTagsForResource',
    description:
      'List tags for a resource. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/resources.html">Proton resources and tagging</a> in the <i>Proton User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceArn: z.intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the resource for the listed tags.',
          }),
      ),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
