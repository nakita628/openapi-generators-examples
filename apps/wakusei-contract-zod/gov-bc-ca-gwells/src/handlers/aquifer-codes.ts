import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAquiferCodesDemand = os.getAquiferCodesDemand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAquiferCodesMaterials = os.getAquiferCodesMaterials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAquiferCodesProductivity = os.getAquiferCodesProductivity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAquiferCodesQualityConcerns = os.getAquiferCodesQualityConcerns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAquiferCodesSubtypes = os.getAquiferCodesSubtypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAquiferCodesVulnerability = os.getAquiferCodesVulnerability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAquiferCodesWaterUse = os.getAquiferCodesWaterUse.handler(async ({ input }) => { throw new Error('Not implemented') })
