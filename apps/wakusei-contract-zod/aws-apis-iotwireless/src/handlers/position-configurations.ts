import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPositionConfigurationsResourceIdentifierResourceType =
  os.getPositionConfigurationsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPositionConfigurationsResourceIdentifierResourceType =
  os.putPositionConfigurationsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPositionConfigurations = os.getPositionConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
