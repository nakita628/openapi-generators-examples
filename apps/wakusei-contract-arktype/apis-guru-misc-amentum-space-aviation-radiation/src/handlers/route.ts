import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRouteAmbientDose = os.getRouteAmbientDose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRouteEffectiveDose = os.getRouteEffectiveDose.handler(async ({ input }) => { throw new Error('Not implemented') })
