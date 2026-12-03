import { os } from '@orpc/server'
import {
  AssociateDelegateToResourceRequestSchema,
  AssociateDelegateToResourceResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceAssociateDelegateToResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.AssociateDelegateToResource',
    description: "Adds a member (user or group) to the resource's set of delegates.",
    successDescription: 'Success',
  })
  .input(AssociateDelegateToResourceRequestSchema)
  .output(AssociateDelegateToResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
