import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGiftsCreateForItems = os.postGiftsCreateForItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGiftsGiftIdCancel = os.postGiftsGiftIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGiftsGiftIdUpdateGift = os.postGiftsGiftIdUpdateGift.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGifts = os.getGifts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGiftsGiftId = os.getGiftsGiftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGiftsGiftIdClaim = os.postGiftsGiftIdClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
