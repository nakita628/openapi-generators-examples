import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeatures = os.getFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeatures = os.postFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeaturesFeatureIdDelete = os.postFeaturesFeatureIdDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFeaturesFeatureId = os.getFeaturesFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeaturesFeatureId = os.postFeaturesFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeaturesFeatureIdArchiveCommand = os.postFeaturesFeatureIdArchiveCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFeaturesFeatureIdActivateCommand = os.postFeaturesFeatureIdActivateCommand.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFeaturesFeatureIdReactivateCommand =
  os.postFeaturesFeatureIdReactivateCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeaturesFeatureIdItemEntitlements = os.getFeaturesFeatureIdItemEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFeaturesFeatureIdItemEntitlements =
  os.postFeaturesFeatureIdItemEntitlements.handler(async ({ input }) => { throw new Error('Not implemented') })
