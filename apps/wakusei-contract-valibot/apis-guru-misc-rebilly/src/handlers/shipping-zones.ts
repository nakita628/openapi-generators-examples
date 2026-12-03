import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShippingZones = os.getShippingZones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShippingZones = os.postShippingZones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShippingZonesId = os.getShippingZonesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putShippingZonesId = os.putShippingZonesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteShippingZonesId = os.deleteShippingZonesId.handler(async ({ input }) => { throw new Error('Not implemented') })
