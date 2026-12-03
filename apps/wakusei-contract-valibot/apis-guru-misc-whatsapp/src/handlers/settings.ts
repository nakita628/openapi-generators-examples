import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSettingsAccountTwoStep = os.postSettingsAccountTwoStep.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSettingsAccountTwoStep = os.deleteSettingsAccountTwoStep.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsApplication = os.getSettingsApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsApplication = os.deleteSettingsApplication.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSettingsApplication = os.patchSettingsApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsApplicationMediaProviders = os.getSettingsApplicationMediaProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsApplicationMediaProviders =
  os.postSettingsApplicationMediaProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsApplicationMediaProvidersProviderName =
  os.deleteSettingsApplicationMediaProvidersProviderName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsBackup = os.postSettingsBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsBusinessProfile = os.getSettingsBusinessProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsBusinessProfile = os.postSettingsBusinessProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsProfileAbout = os.getSettingsProfileAbout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSettingsProfileAbout = os.patchSettingsProfileAbout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSettingsProfilePhoto = os.getSettingsProfilePhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSettingsProfilePhoto = os.postSettingsProfilePhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsProfilePhoto = os.deleteSettingsProfilePhoto.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSettingsRestore = os.postSettingsRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
