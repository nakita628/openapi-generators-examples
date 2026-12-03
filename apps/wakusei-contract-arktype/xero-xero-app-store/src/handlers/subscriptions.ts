import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptionsSubscriptionId = os.getSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords =
  os.postSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecords.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId =
  os.putSubscriptionsSubscriptionIdItemsSubscriptionItemIdUsageRecordsUsageRecordId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSubscriptionsSubscriptionIdUsageRecords =
  os.getSubscriptionsSubscriptionIdUsageRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
