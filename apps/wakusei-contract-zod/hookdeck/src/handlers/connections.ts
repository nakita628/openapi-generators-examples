import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnections = os.getConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConnections = os.postConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnections = os.putConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionsCount = os.getConnectionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionsId = os.getConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsId = os.putConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteConnectionsId = os.deleteConnectionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsIdDisable = os.putConnectionsIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsIdArchive = os.putConnectionsIdArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsIdEnable = os.putConnectionsIdEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsIdUnarchive = os.putConnectionsIdUnarchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConnectionsIdPause = os.putConnectionsIdPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConnectionsIdUnpause = os.putConnectionsIdUnpause.handler(async ({ input }) => { throw new Error('Not implemented') })
