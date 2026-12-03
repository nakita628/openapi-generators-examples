import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProviderExternalIdApplications = os.postProviderExternalIdApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProviderExternalIdApplicationsApplicationId =
  os.deleteProviderExternalIdApplicationsApplicationId.handler(async ({ input }) => { throw new Error('Not implemented') })
