import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptions = os.postSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsId = os.getSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsId = os.putSubscriptionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsIdChangeItems = os.postSubscriptionsIdChangeItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsIdInterimInvoice = os.postSubscriptionsIdInterimInvoice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsIdTimeline = os.getSubscriptionsIdTimeline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsIdTimeline = os.postSubscriptionsIdTimeline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsIdTimelineMessageId = os.getSubscriptionsIdTimelineMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubscriptionsIdTimelineMessageId =
  os.deleteSubscriptionsIdTimelineMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsIdUpcomingInvoices = os.getSubscriptionsIdUpcomingInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue =
  os.postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue.handler(async ({ input }) => { throw new Error('Not implemented') })
