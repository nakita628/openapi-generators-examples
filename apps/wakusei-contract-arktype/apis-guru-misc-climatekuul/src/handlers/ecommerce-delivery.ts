import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEcommerceDelivery = os.postEcommerceDelivery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEcommerceDeliveryConfirmCarbonOffset =
  os.patchEcommerceDeliveryConfirmCarbonOffset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEcommerceDeliveryConfirmPayment = os.patchEcommerceDeliveryConfirmPayment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEcommerceDeliveryConfirmPlanting =
  os.patchEcommerceDeliveryConfirmPlanting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEcommerceDeliveryConfirmTransaction =
  os.patchEcommerceDeliveryConfirmTransaction.handler(async ({ input }) => { throw new Error('Not implemented') })
