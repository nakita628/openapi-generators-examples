import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1ShoppersSubaccount = os.postV1ShoppersSubaccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ShoppersShopperId = os.getV1ShoppersShopperId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ShoppersShopperId = os.postV1ShoppersShopperId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ShoppersShopperId = os.deleteV1ShoppersShopperId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ShoppersShopperIdFactorsPassword =
  os.putV1ShoppersShopperIdFactorsPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ShoppersShopperIdStatus = os.getV1ShoppersShopperIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
