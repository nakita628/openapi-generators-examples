import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deletePeeringsPeeringId = os.deletePeeringsPeeringId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeerings = os.getPeerings.handler(async ({ input }) => { throw new Error('Not implemented') })
