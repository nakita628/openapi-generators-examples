import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSystemMetadataAdminOnboarding = os.getSystemMetadataAdminOnboarding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSystemMetadataAdminOnboarding = os.postSystemMetadataAdminOnboarding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSystemMetadataReverseGeocodingState =
  os.getSystemMetadataReverseGeocodingState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSystemMetadataVersionCheckState = os.getSystemMetadataVersionCheckState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
