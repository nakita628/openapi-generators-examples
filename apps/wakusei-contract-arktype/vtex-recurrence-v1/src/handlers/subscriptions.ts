import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubscriptions = os.getSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptions = os.putSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsMe = os.getSubscriptionsMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsSettings = os.getSubscriptionsSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSubscriptionsSettings = os.putSubscriptionsSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsRecurrenceId = os.getSubscriptionsRecurrenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscriptionsRecurrenceId = os.patchSubscriptionsRecurrenceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSubscriptionsRecurrenceIdAddresses =
  os.getSubscriptionsRecurrenceIdAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubscriptionsRecurrenceIdItems = os.postSubscriptionsRecurrenceIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSubscriptionsRecurrenceIdReindex =
  os.patchSubscriptionsRecurrenceIdReindex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubscriptionsRecurrenceidAccounts = os.getSubscriptionsRecurrenceidAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
