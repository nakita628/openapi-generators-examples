import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOfferingTransactionsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListOfferingTransactions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingTransactions',
    description:
      'Returns a list of all historical purchases, renewals, and system renewal transactions for an AWS account. The list is paginated and ordered by a descending timestamp (most recent transactions are first). The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    successDescription: 'Success',
  })
  .input(z.object({ nextToken: z.string().exactOptional() }))
  .output(ListOfferingTransactionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
