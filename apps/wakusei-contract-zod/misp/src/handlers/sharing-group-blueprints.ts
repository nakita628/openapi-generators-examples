import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSharingGroupBlueprintsAdd = os.postSharingGroupBlueprintsAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId =
  os.deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupBlueprintsDetachSharingGroupBlueprintId =
  os.postSharingGroupBlueprintsDetachSharingGroupBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupBlueprintsEditSharingGroupBlueprintId =
  os.postSharingGroupBlueprintsEditSharingGroupBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharingGroupBlueprintsExecuteSharingGroupBlueprintId =
  os.postSharingGroupBlueprintsExecuteSharingGroupBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharingGroupBlueprintsIndex = os.getSharingGroupBlueprintsIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSharingGroupBlueprintsViewSharingGroupBlueprintId =
  os.getSharingGroupBlueprintsViewSharingGroupBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId =
  os.getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintId.handler(async ({ input }) => { throw new Error('Not implemented') })
