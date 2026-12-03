import { os } from '@orpc/server'
import { DisassociateMemberAccountRequestSchema } from '../components'

export const postXAmzTargetMacieServiceDisassociateMemberAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
    description: '(Discontinued) Removes the specified member account from Amazon Macie Classic.',
    successDescription: 'Success',
  })
  .input(DisassociateMemberAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
