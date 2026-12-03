import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2HealthLive = os.getV2HealthLive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2HealthReady = os.getV2HealthReady.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ModelsMODELNAMEVersionsMODELVERSIONReady =
  os.getV2ModelsMODELNAMEVersionsMODELVERSIONReady.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2 = os.getV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ModelsMODELNAMEVersionsMODELVERSION =
  os.getV2ModelsMODELNAMEVersionsMODELVERSION.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ModelsMODELNAMEVersionsMODELVERSIONInfer =
  os.postV2ModelsMODELNAMEVersionsMODELVERSIONInfer.handler(async ({ input }) => { throw new Error('Not implemented') })
