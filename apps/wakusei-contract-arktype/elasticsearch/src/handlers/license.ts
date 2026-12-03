import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLicense = os.getLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicense = os.postLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLicense = os.putLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLicense = os.deleteLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLicenseBasicStatus = os.getLicenseBasicStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLicenseTrialStatus = os.getLicenseTrialStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicenseStartBasic = os.postLicenseStartBasic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicenseStartTrial = os.postLicenseStartTrial.handler(async ({ input }) => { throw new Error('Not implemented') })
