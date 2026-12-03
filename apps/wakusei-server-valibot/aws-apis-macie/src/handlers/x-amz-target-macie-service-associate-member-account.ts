import { os } from '@orpc/server'
import { AssociateMemberAccountRequestSchema } from '../components'

export const postXAmzTargetMacieServiceAssociateMemberAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.AssociateMemberAccount',
    description:
      '(Discontinued) Associates a specified Amazon Web Services account with Amazon Macie Classic as a member account.',
    successDescription: 'Success',
  })
  .input(AssociateMemberAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
