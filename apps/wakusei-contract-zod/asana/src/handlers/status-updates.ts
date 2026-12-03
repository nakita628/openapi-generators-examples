import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatusUpdatesStatusUpdateGid = os.getStatusUpdatesStatusUpdateGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStatusUpdatesStatusUpdateGid = os.deleteStatusUpdatesStatusUpdateGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStatusUpdates = os.getStatusUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatusUpdates = os.postStatusUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
