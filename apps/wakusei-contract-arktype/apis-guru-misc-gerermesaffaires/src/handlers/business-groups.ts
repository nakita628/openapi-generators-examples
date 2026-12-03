import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBusinessGroups = os.getBusinessGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessGroups = os.postBusinessGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBusinessGroups = os.patchBusinessGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessGroupsAll = os.getBusinessGroupsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessGroupsId = os.getBusinessGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessGroupsIdSpaces = os.getBusinessGroupsIdSpaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBusinessGroupsIdSpacesSpaceId = os.deleteBusinessGroupsIdSpacesSpaceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace =
  os.postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces =
  os.postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
