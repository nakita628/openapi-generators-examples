import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putTrafficDistributionGroup = os.putTrafficDistributionGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrafficDistributionGroupTrafficDistributionGroupId =
  os.getTrafficDistributionGroupTrafficDistributionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTrafficDistributionGroupTrafficDistributionGroupId =
  os.deleteTrafficDistributionGroupTrafficDistributionGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
