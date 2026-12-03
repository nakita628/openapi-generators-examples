import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsForResourceOutputSchema, ResourceARNSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
    description:
      'Lists the tags that have been added to the specified resource. This operation is supported in storage gateways of all types.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'Marker?': type('string'),
      ResourceARN: type(ResourceARNSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
        ),
      ),
    }),
  )
  .output(ListTagsForResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
