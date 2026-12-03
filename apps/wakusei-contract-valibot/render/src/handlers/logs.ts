import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogs = os.getLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsSubscribe = os.getLogsSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsValues = os.getLogsValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsStreamsOwnerOwnerId = os.getLogsStreamsOwnerOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLogsStreamsOwnerOwnerId = os.putLogsStreamsOwnerOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLogsStreamsOwnerOwnerId = os.deleteLogsStreamsOwnerOwnerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLogsStreamsResource = os.getLogsStreamsResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsStreamsResourceResourceId = os.getLogsStreamsResourceResourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLogsStreamsResourceResourceId = os.putLogsStreamsResourceResourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLogsStreamsResourceResourceId = os.deleteLogsStreamsResourceResourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
