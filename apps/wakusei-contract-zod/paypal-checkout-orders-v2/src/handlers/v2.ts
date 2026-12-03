import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2CheckoutOrders = os.postV2CheckoutOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CheckoutOrdersId = os.getV2CheckoutOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2CheckoutOrdersId = os.patchV2CheckoutOrdersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CheckoutOrdersIdConfirmPaymentSource =
  os.postV2CheckoutOrdersIdConfirmPaymentSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CheckoutOrdersIdAuthorize = os.postV2CheckoutOrdersIdAuthorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CheckoutOrdersIdCapture = os.postV2CheckoutOrdersIdCapture.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CheckoutOrdersIdTrack = os.postV2CheckoutOrdersIdTrack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2CheckoutOrdersIdTrackersTrackerId =
  os.patchV2CheckoutOrdersIdTrackersTrackerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CheckoutOrdersOrderUpdateCallback =
  os.postV2CheckoutOrdersOrderUpdateCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
