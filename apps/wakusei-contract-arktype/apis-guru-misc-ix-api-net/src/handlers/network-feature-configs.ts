import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworkFeatureConfigs = os.getNetworkFeatureConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNetworkFeatureConfigs = os.postNetworkFeatureConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getNetworkFeatureConfigsId = os.getNetworkFeatureConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putNetworkFeatureConfigsId = os.putNetworkFeatureConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteNetworkFeatureConfigsId = os.deleteNetworkFeatureConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNetworkFeatureConfigsId = os.patchNetworkFeatureConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
