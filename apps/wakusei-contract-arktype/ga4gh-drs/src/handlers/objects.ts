import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getObjectsObjectId = os.getObjectsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postObjectsObjectId = os.postObjectsObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postObjects = os.postObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getObjectsObjectIdAccessAccessId = os.getObjectsObjectIdAccessAccessId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postObjectsObjectIdAccessAccessId = os.postObjectsObjectIdAccessAccessId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postObjectsAccess = os.postObjectsAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
