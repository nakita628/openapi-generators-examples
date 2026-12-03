import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchBetaFeaturesInstanceSettings = os.patchBetaFeaturesInstanceSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBetaFeaturesDomain = os.putBetaFeaturesDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
