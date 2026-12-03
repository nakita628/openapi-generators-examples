import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3LogsAppId = os.getV3LogsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3LogsAppIdDrains = os.getV3LogsAppIdDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3LogsAppIdDrains = os.postV3LogsAppIdDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3LogsAppIdDrainsIdOrUrl = os.getV3LogsAppIdDrainsIdOrUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV3LogsAppIdDrainsIdOrUrl = os.deleteV3LogsAppIdDrainsIdOrUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3LogsAppIdLogsChunked = os.getV3LogsAppIdLogsChunked.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV3LogsAppIdLogsSocket = os.getV3LogsAppIdLogsSocket.handler(async ({ input }) => { throw new Error('Not implemented') })
