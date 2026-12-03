import { os } from '@orpc/server'
import { UpdateMailboxQuotaRequestSchema, UpdateMailboxQuotaResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceUpdateMailboxQuota = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
    description: "Updates a user's current mailbox quota for a specified organization and user.",
    successDescription: 'Success',
  })
  .input(UpdateMailboxQuotaRequestSchema)
  .output(UpdateMailboxQuotaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
