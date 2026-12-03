import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEntities = os.getEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEntities = os.postEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEntitiesEntityId = os.getEntitiesEntityId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEntitiesEntityIdSupplementalDocuments =
  os.postEntitiesEntityIdSupplementalDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
