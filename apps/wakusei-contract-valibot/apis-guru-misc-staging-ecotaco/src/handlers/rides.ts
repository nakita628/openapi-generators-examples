import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRidesId = os.getRidesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRidesIdCancel = os.getRidesIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRidesIdCancelFees = os.getRidesIdCancelFees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRidesIdEstimate = os.getRidesIdEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRidesIdReserve = os.postRidesIdReserve.handler(async ({ input }) => { throw new Error('Not implemented') })
