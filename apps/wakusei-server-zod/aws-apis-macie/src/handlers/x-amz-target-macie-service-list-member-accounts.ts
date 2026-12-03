import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMemberAccountsResultSchema } from '../components'

export const postXAmzTargetMacieServiceListMemberAccounts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.ListMemberAccounts',
    description:
      '(Discontinued) Lists all Amazon Macie Classic member accounts for the current Macie Classic administrator account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListMemberAccountsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
