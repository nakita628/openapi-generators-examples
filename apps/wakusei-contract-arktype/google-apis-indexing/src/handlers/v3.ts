import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3UrlNotificationsMetadata = os.getV3UrlNotificationsMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV3UrlNotificationsPublish = os.postV3UrlNotificationsPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
