import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetHealthLakeTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.TagResource',
    description: ' Adds a user specifed key and value tag to a Data Store. ',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
