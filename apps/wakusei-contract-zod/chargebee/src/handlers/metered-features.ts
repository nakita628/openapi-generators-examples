import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMeteredFeaturesMeteredFeatureIdReactivateCommand =
  os.postMeteredFeaturesMeteredFeatureIdReactivateCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeteredFeaturesMeteredFeatureIdDelete =
  os.postMeteredFeaturesMeteredFeatureIdDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeteredFeatures = os.postMeteredFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMeteredFeaturesMeteredFeatureIdArchiveCommand =
  os.postMeteredFeaturesMeteredFeatureIdArchiveCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
