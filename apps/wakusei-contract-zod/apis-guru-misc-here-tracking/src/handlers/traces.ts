import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTracesV2Health = os.getTracesV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTracesV2Version = os.getTracesV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTracesV2TrackingId = os.getTracesV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTracesV2TrackingId = os.deleteTracesV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
