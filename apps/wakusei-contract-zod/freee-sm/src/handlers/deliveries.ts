import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeliveries = os.getDeliveries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeliveries = os.postDeliveries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeliveriesId = os.getDeliveriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDeliveriesId = os.patchDeliveriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeliveriesIdCancellation = os.postDeliveriesIdCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeliveriesIdDeliveryStatus = os.putDeliveriesIdDeliveryStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDeliveriesIdAcceptanceStatus = os.putDeliveriesIdAcceptanceStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
