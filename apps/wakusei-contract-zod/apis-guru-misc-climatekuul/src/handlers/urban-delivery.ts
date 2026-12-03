import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUrbanDelivery = os.postUrbanDelivery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUrbanDeliveryConfirmCarbonOffset =
  os.patchUrbanDeliveryConfirmCarbonOffset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUrbanDeliveryConfirmPayment = os.patchUrbanDeliveryConfirmPayment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUrbanDeliveryConfirmPlanting = os.patchUrbanDeliveryConfirmPlanting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUrbanDeliveryConfirmTransaction = os.patchUrbanDeliveryConfirmTransaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
