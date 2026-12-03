import { os } from '@orpc/server'
import {
  DisassociateDelegateFromResourceRequestSchema,
  DisassociateDelegateFromResourceResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDisassociateDelegateFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource',
    description: "Removes a member from the resource's set of delegates.",
    successDescription: 'Success',
  })
  .input(DisassociateDelegateFromResourceRequestSchema)
  .output(DisassociateDelegateFromResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
