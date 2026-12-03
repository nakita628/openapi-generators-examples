import { os } from '@orpc/server'
import { ListResourcesRequestSchema, ListResourcesResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419ListResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.ListResources',
    description: 'Lists resources associated with a project in AWS CodeStar.',
    successDescription: 'Success',
  })
  .input(ListResourcesRequestSchema)
  .output(ListResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
