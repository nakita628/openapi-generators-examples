import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLicense = os.getLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicense = os.postLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLicenseLicenseNumber = os.getLicenseLicenseNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicenseLicenseNumber = os.postLicenseLicenseNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLicenseLicenseNumber = os.deleteLicenseLicenseNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
