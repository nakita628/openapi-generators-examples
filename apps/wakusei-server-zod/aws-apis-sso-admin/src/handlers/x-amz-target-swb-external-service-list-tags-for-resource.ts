import { os } from '@orpc/server'
import * as z from 'zod'
import {
  InstanceArnSchema,
  ListTagsForResourceResponseSchema,
  TaggableResourceArnSchema,
} from '../components'

export const postXAmzTargetSWBExternalServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SWBExternalService.ListTagsForResource',
    description: 'Lists the tags that are attached to a specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      InstanceArn: z.intersection(
        InstanceArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the IAM Identity Center instance under which the operation will be executed. For more information about ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and AWS Service Namespaces</a> in the <i>AWS General Reference</i>.',
          }),
      ),
      ResourceArn: z.intersection(
        TaggableResourceArnSchema,
        z.any().meta({ description: 'The ARN of the resource with the tags to be listed.' }),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
