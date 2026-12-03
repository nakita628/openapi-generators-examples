import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentProductCertifications = os.getV1ParentProductCertifications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentProducts = os.getV1ParentProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentProductsName = os.getV1ParentProductsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ParentProductsName = os.putV1ParentProductsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ParentProductsName = os.deleteV1ParentProductsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
