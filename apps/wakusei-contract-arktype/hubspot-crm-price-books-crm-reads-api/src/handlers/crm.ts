import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmObjects202609ObjectType = os.getCrmObjects202609ObjectType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609ObjectTypeBatchRead =
  os.postCrmObjects202609ObjectTypeBatchRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmObjects202609ObjectTypeObjectId =
  os.getCrmObjects202609ObjectTypeObjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
