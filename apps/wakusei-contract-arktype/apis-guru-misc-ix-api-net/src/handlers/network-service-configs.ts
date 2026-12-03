import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworkServiceConfigs = os.getNetworkServiceConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetworkServiceConfigs = os.postNetworkServiceConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworkServiceConfigsId = os.getNetworkServiceConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNetworkServiceConfigsId = os.putNetworkServiceConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNetworkServiceConfigsId = os.deleteNetworkServiceConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNetworkServiceConfigsId = os.patchNetworkServiceConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworkServiceConfigsIdCancellationPolicy =
  os.getNetworkServiceConfigsIdCancellationPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
