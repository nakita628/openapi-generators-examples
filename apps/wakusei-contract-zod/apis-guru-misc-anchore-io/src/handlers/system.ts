import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystem = os.getSystem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemErrorCodes = os.getSystemErrorCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemFeeds = os.getSystemFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemFeeds = os.postSystemFeeds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSystemFeedsFeed = os.putSystemFeedsFeed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSystemFeedsFeed = os.deleteSystemFeedsFeed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSystemFeedsFeedGroup = os.putSystemFeedsFeedGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSystemFeedsFeedGroup = os.deleteSystemFeedsFeedGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemPolicySpec = os.getSystemPolicySpec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemServices = os.getSystemServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemServicesServicename = os.getSystemServicesServicename.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemServicesServicenameHostid = os.getSystemServicesServicenameHostid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSystemServicesServicenameHostid =
  os.deleteSystemServicesServicenameHostid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSystemWebhooksWebhookTypeTest = os.postSystemWebhooksWebhookTypeTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
