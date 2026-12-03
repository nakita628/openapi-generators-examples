import { os } from '@orpc/server'
import { ListAPIKeysRequestSchema, ListAPIKeysResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729ListAPIKeys = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
    description: "Retrieves a list of the API keys that you've defined for the specified scope. ",
    successDescription: 'Success',
  })
  .input(ListAPIKeysRequestSchema)
  .output(ListAPIKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
