import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListMemberAccountsResultSchema } from '../components'

export const postXAmzTargetMacieServiceListMemberAccounts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.ListMemberAccounts',
    description:
      '(Discontinued) Lists all Amazon Macie Classic member accounts for the current Macie Classic administrator account.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListMemberAccountsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
