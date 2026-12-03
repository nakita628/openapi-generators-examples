import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListTagsForResource',
    description:
      'Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
          ),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
