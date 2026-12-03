import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHubBusinessGroupsIdMenus = os.getHubBusinessGroupsIdMenus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHubDocuments = os.postHubDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHubMenus = os.getHubMenus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHubMenusAll = os.getHubMenusAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubPayslips = os.postHubPayslips.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubSpacesSpaceIdDocuments = os.postHubSpacesSpaceIdDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHubSpacesSpaceIdMenus = os.getHubSpacesSpaceIdMenus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubSpacesSpaceIdPayslips = os.postHubSpacesSpaceIdPayslips.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
