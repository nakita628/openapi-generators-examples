import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmProperties202609ObjectType = os.getCrmProperties202609ObjectType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmProperties202609ObjectType = os.postCrmProperties202609ObjectType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmProperties202609ObjectTypeBatchArchive =
  os.postCrmProperties202609ObjectTypeBatchArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmProperties202609ObjectTypeBatchCreate =
  os.postCrmProperties202609ObjectTypeBatchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmProperties202609ObjectTypeBatchRead =
  os.postCrmProperties202609ObjectTypeBatchRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmProperties202609ObjectTypeGroups =
  os.getCrmProperties202609ObjectTypeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmProperties202609ObjectTypeGroups =
  os.postCrmProperties202609ObjectTypeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmProperties202609ObjectTypeGroupsGroupName =
  os.getCrmProperties202609ObjectTypeGroupsGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmProperties202609ObjectTypeGroupsGroupName =
  os.deleteCrmProperties202609ObjectTypeGroupsGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmProperties202609ObjectTypeGroupsGroupName =
  os.patchCrmProperties202609ObjectTypeGroupsGroupName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmProperties202609ObjectTypePropertyName =
  os.getCrmProperties202609ObjectTypePropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmProperties202609ObjectTypePropertyName =
  os.deleteCrmProperties202609ObjectTypePropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmProperties202609ObjectTypePropertyName =
  os.patchCrmProperties202609ObjectTypePropertyName.handler(async ({ input }) => { throw new Error('Not implemented') })
