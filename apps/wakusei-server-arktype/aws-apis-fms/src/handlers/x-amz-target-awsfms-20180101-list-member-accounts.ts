import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListMemberAccountsResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListMemberAccounts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
    description:
      "<p>Returns a <code>MemberAccounts</code> object that lists the member accounts in the administrator's Amazon Web Services organization.</p> <p>Either an Firewall Manager administrator or the organization's management account can make this request.</p>",
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListMemberAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
