import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeedConnections = os.getFeedConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedConnections = os.postFeedConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeedConnectionsId = os.getFeedConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeedConnectionsDeleteRequests = os.postFeedConnectionsDeleteRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
