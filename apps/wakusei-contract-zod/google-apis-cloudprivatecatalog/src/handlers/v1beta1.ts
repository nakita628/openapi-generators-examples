import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1ResourceCatalogsSearch = os.getV1beta1ResourceCatalogsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ResourceProductsSearch = os.getV1beta1ResourceProductsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ResourceVersionsSearch = os.getV1beta1ResourceVersionsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
