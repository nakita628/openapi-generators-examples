import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListMemberAccountsResultSchema } from '../components'

export const postXAmzTargetMacieServiceListMemberAccounts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.ListMemberAccounts',
    description:
      '(Discontinued) Lists all Amazon Macie Classic member accounts for the current Macie Classic administrator account.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListMemberAccountsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
