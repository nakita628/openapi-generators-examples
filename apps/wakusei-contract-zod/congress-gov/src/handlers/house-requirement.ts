import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHouseRequirement = os.getHouseRequirement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHouseRequirementRequirementNumber = os.getHouseRequirementRequirementNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHouseRequirementRequirementNumberMatchingCommunications =
  os.getHouseRequirementRequirementNumberMatchingCommunications.handler(async ({ input }) => { throw new Error('Not implemented') })
