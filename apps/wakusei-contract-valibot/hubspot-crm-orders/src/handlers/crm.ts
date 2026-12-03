import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmObjects202609Orders = os.getCrmObjects202609Orders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609Orders = os.postCrmObjects202609Orders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609OrdersBatchArchive =
  os.postCrmObjects202609OrdersBatchArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609OrdersBatchCreate =
  os.postCrmObjects202609OrdersBatchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609OrdersBatchRead = os.postCrmObjects202609OrdersBatchRead.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609OrdersBatchUpdate =
  os.postCrmObjects202609OrdersBatchUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609OrdersBatchUpsert =
  os.postCrmObjects202609OrdersBatchUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjects202609OrdersGdprDelete = os.postCrmObjects202609OrdersGdprDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609OrdersMerge = os.postCrmObjects202609OrdersMerge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjects202609OrdersSearch = os.postCrmObjects202609OrdersSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmObjects202609OrdersOrderId = os.getCrmObjects202609OrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCrmObjects202609OrdersOrderId = os.deleteCrmObjects202609OrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCrmObjects202609OrdersOrderId = os.patchCrmObjects202609OrdersOrderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmObjects202609OrdersOrderIdAssociationsToObjectType =
  os.getCrmObjects202609OrdersOrderIdAssociationsToObjectType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId =
  os.putCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId =
  os.putCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId =
  os.deleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
