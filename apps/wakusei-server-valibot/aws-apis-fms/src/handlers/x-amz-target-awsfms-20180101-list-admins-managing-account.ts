import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAdminsManagingAccountResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListAdminsManagingAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
    description:
      'Lists the accounts that are managing the specified Organizations member account. This is useful for any member account so that they can view the accounts who are managing their account. This operation only returns the managing administrators that have the requested account within their <a>AdminScope</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListAdminsManagingAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
