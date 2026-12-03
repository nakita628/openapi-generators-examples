import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postItemPromotion = os.postItemPromotion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getItemPromotionPromotionId = os.getItemPromotionPromotionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putItemPromotionPromotionId = os.putItemPromotionPromotionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteItemPromotionPromotionId = os.deleteItemPromotionPromotionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
