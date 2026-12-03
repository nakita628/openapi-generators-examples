import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPromotion = os.getPromotion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPromotionPromotionIdGetListingSet = os.getPromotionPromotionIdGetListingSet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPromotionPromotionIdPause = os.postPromotionPromotionIdPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPromotionPromotionIdResume = os.postPromotionPromotionIdResume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
