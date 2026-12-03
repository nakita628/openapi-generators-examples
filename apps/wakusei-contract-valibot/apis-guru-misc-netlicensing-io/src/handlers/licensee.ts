import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLicensee = os.getLicensee.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLicensee = os.postLicensee.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLicenseeLicenseeNumber = os.getLicenseeLicenseeNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLicenseeLicenseeNumber = os.postLicenseeLicenseeNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLicenseeLicenseeNumber = os.deleteLicenseeLicenseeNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLicenseeLicenseeNumberTransfer = os.postLicenseeLicenseeNumberTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLicenseeLicenseeNumberValidate = os.postLicenseeLicenseeNumberValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
