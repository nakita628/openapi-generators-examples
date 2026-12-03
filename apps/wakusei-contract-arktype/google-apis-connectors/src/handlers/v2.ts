import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ConnectionExecuteSqlQuery = os.postV2ConnectionExecuteSqlQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2EntityTypeEntitiesDeleteEntitiesWithConditions =
  os.postV2EntityTypeEntitiesDeleteEntitiesWithConditions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2EntityTypeEntitiesUpdateEntitiesWithConditions =
  os.postV2EntityTypeEntitiesUpdateEntitiesWithConditions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameExecute = os.postV2NameExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentActions = os.getV2ParentActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentEntities = os.getV2ParentEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentEntities = os.postV2ParentEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentEntityTypes = os.getV2ParentEntityTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
