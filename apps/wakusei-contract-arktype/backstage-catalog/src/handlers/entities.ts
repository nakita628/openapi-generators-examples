import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntities = os.getEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntitiesByUidUid = os.getEntitiesByUidUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEntitiesByUidUid = os.deleteEntitiesByUidUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntitiesByNameKindNamespaceName = os.getEntitiesByNameKindNamespaceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEntitiesByNameKindNamespaceNameAncestry =
  os.getEntitiesByNameKindNamespaceNameAncestry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEntitiesByRefs = os.postEntitiesByRefs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntitiesByQuery = os.getEntitiesByQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEntitiesByQuery = os.postEntitiesByQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
