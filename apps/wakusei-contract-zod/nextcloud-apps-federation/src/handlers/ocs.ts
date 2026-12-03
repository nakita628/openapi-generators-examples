import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOcsV2PhpAppsFederationApiV1SharedSecret =
  os.getOcsV2PhpAppsFederationApiV1SharedSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcsV2PhpAppsFederationApiV1RequestSharedSecret =
  os.postOcsV2PhpAppsFederationApiV1RequestSharedSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOcsV2PhpCloudSharedSecret = os.getOcsV2PhpCloudSharedSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcsV2PhpCloudSharedSecret = os.postOcsV2PhpCloudSharedSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOcsV2PhpAppsFederationTrustedServers =
  os.getOcsV2PhpAppsFederationTrustedServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcsV2PhpAppsFederationTrustedServers =
  os.postOcsV2PhpAppsFederationTrustedServers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOcsV2PhpAppsFederationTrustedServersId =
  os.deleteOcsV2PhpAppsFederationTrustedServersId.handler(async ({ input }) => { throw new Error('Not implemented') })
