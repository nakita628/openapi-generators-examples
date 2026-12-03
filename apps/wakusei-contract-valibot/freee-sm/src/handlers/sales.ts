import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSales = os.getSales.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSales = os.postSales.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSalesId = os.getSalesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSalesId = os.patchSalesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSalesIdCancellation = os.postSalesIdCancellation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSalesIdCollectionStatus = os.putSalesIdCollectionStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
