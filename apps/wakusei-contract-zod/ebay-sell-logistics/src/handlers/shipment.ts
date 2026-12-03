import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postShipmentCreateFromShippingQuote = os.postShipmentCreateFromShippingQuote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShipmentShipmentId = os.getShipmentShipmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShipmentShipmentIdCancel = os.postShipmentShipmentIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShipmentShipmentIdDownloadLabelFile =
  os.getShipmentShipmentIdDownloadLabelFile.handler(async ({ input }) => { throw new Error('Not implemented') })
