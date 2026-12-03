import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegions = os.getRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegions = os.postRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegionsId = os.getRegionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegionsId = os.deleteRegionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRegionsId = os.patchRegionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegionsIdRegenerateProxyApiKey = os.postRegionsIdRegenerateProxyApiKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRegionsIdRegenerateSshGatewayApiKey =
  os.postRegionsIdRegenerateSshGatewayApiKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegionsIdRegenerateSnapshotManagerCredentials =
  os.postRegionsIdRegenerateSnapshotManagerCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
