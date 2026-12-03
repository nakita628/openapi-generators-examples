import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postObjectsObjectTypeBatchUpsert = os.postObjectsObjectTypeBatchUpsert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getObjectsObjectTypeRecords = os.getObjectsObjectTypeRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postObjectsObjectTypeBatchDelete = os.postObjectsObjectTypeBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getObjectsObjectTypeAssociatedRecords =
  os.getObjectsObjectTypeAssociatedRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
