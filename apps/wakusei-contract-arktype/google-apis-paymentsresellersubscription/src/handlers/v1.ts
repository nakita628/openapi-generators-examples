import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameEntitle = os.postV1NameEntitle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameExtend = os.postV1NameExtend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameUndoCancel = os.postV1NameUndoCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentProducts = os.getV1ParentProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentPromotions = os.getV1ParentPromotions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentPromotionsFindEligible = os.postV1ParentPromotionsFindEligible.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentSubscriptions = os.postV1ParentSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentSubscriptionsProvision = os.postV1ParentSubscriptionsProvision.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
