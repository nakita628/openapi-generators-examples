import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUtilityLicenseTypes = os.getUtilityLicenseTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUtilityLicensingModels = os.getUtilityLicensingModels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
