import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKeysKey = os.getKeysKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysKeyConfigs = os.getKeysKeyConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeysKeyConfigs = os.postKeysKeyConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysKeyConfigsConfig = os.getKeysKeyConfigsConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeysKeyConfigsConfig = os.postKeysKeyConfigsConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteKeysKeyConfigsConfig = os.deleteKeysKeyConfigsConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKeysKeyDetails = os.getKeysKeyDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysKeyLicensees = os.getKeysKeyLicensees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKeysKeyLicensees = os.postKeysKeyLicensees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysKeyLicenseesLicensee = os.getKeysKeyLicenseesLicensee.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putKeysKeyLicenseesLicensee = os.putKeysKeyLicenseesLicensee.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteKeysKeyLicenseesLicensee = os.deleteKeysKeyLicenseesLicensee.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getKeysKeyLookups = os.getKeysKeyLookups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKeysKeyUsage = os.getKeysKeyUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
