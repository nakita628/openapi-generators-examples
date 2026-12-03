import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postObjectsRestsearch = os.postObjectsRestsearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postObjectsAddEventIdObjectTemplateId =
  os.postObjectsAddEventIdObjectTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getObjectsViewObjectId = os.getObjectsViewObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteObjectsDeleteObjectIdHardDelete =
  os.deleteObjectsDeleteObjectIdHardDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
