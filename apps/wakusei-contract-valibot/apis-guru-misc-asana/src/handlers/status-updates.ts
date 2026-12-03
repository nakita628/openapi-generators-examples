import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatusUpdates = os.getStatusUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatusUpdates = os.postStatusUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusUpdatesStatusGid = os.getStatusUpdatesStatusGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteStatusUpdatesStatusGid = os.deleteStatusUpdatesStatusGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
