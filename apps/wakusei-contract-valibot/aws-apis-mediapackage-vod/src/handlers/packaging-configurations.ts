import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPackagingConfigurations = os.getPackagingConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPackagingConfigurations = os.postPackagingConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPackagingConfigurationsId = os.getPackagingConfigurationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePackagingConfigurationsId = os.deletePackagingConfigurationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
