import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionOrganizationActivityList = os.getActionOrganizationActivityList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationActivityListHtml =
  os.getActionOrganizationActivityListHtml.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionOrganizationAutocomplete = os.getActionOrganizationAutocomplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationFollowerCount = os.getActionOrganizationFollowerCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationFollowerList = os.getActionOrganizationFollowerList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationList = os.getActionOrganizationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationListForUser = os.getActionOrganizationListForUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationRevisionList = os.getActionOrganizationRevisionList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionOrganizationShow = os.getActionOrganizationShow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionPackageActivityList = os.getActionPackageActivityList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionPackageActivityListHtml = os.getActionPackageActivityListHtml.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionPackageAutocomplete = os.getActionPackageAutocomplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionPackageList = os.getActionPackageList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionPackageRelationshipsList = os.getActionPackageRelationshipsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionPackageRevisionList = os.getActionPackageRevisionList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionPackageSearch = os.getActionPackageSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionPackageShow = os.getActionPackageShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionRelatedList = os.getActionRelatedList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionResourceSearch = os.getActionResourceSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionResourceShow = os.getActionResourceShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionStatusShow = os.getActionStatusShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionTagList = os.getActionTagList.handler(async ({ input }) => { throw new Error('Not implemented') })
