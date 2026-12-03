import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnterpriseLicense = os.getEnterpriseLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnterpriseLicense = os.postEnterpriseLicense.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterpriseLicenseLicenseUuid = os.getEnterpriseLicenseLicenseUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEnterpriseLicenseLicenseUuid = os.putEnterpriseLicenseLicenseUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnterpriseLicenseLicenseUuid = os.deleteEnterpriseLicenseLicenseUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEnterpriseLicenseLicenseUuid = os.patchEnterpriseLicenseLicenseUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterpriseLicenseLicenseUuidUsedBy =
  os.getEnterpriseLicenseLicenseUuidUsedBy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnterpriseLicenseInstallId = os.getEnterpriseLicenseInstallId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterpriseLicenseSummary = os.getEnterpriseLicenseSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnterpriseLicenseUserCounts = os.getEnterpriseLicenseUserCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
