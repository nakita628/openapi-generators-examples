import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRemoteServers = os.getRemoteServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRemoteServers = os.postRemoteServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRemoteServersId = os.getRemoteServersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRemoteServersId = os.deleteRemoteServersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRemoteServersId = os.patchRemoteServersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRemoteServersIdConfigurationFile = os.getRemoteServersIdConfigurationFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRemoteServersIdConfigurationFile = os.postRemoteServersIdConfigurationFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
