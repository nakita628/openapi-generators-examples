import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroupsApplications = os.getGroupsApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsApplications = os.postGroupsApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsApplicationsId = os.getGroupsApplicationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsApplicationsId = os.deleteGroupsApplicationsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsApplicationsIdTiers = os.getGroupsApplicationsIdTiers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGroupsApplicationsIdTiers = os.postGroupsApplicationsIdTiers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsApplicationsIdTiersTierId = os.getGroupsApplicationsIdTiersTierId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteGroupsApplicationsIdTiersTierId =
  os.deleteGroupsApplicationsIdTiersTierId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsTiersTierId = os.getGroupsTiersTierId.handler(async ({ input }) => { throw new Error('Not implemented') })
