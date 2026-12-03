import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBusinessEntitiesBusinessEntityId = os.getBusinessEntitiesBusinessEntityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessEntitiesBusinessEntityId = os.postBusinessEntitiesBusinessEntityId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusinessEntities = os.getBusinessEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessEntities = os.postBusinessEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessEntitiesTransfers = os.getBusinessEntitiesTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessEntitiesTransfers = os.postBusinessEntitiesTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
