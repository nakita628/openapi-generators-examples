import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogsDrains = os.getLogsDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLogsDrainsDrainId = os.putLogsDrainsDrainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsLogsChunkedAppId = os.getLogsLogsChunkedAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsLogsSocketAppId = os.getLogsLogsSocketAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsAppId = os.getLogsAppId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsAppIdDrains = os.getLogsAppIdDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLogsAppIdDrains = os.postLogsAppIdDrains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsAppIdDrainsIdOrUrl = os.getLogsAppIdDrainsIdOrUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLogsAppIdDrainsIdOrUrl = os.deleteLogsAppIdDrainsIdOrUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLogsAppIdSse = os.getLogsAppIdSse.handler(async ({ input }) => { throw new Error('Not implemented') })
