import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTenantOrdersOrderIdQueriesAttempteddelivery =
  os.postTenantOrdersOrderIdQueriesAttempteddelivery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder =
  os.postTenantOrdersOrderIdQueriesAttempteddeliveryResolutionRedeliverorder.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
