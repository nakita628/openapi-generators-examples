import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFees = os.getFees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeesLagoId = os.getFeesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeesLagoId = os.putFeesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeesLagoId = os.deleteFeesLagoId.handler(async ({ input }) => { throw new Error('Not implemented') })
