import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLegs = os.getLegs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLegsLegId = os.deleteLegsLegId.handler(async ({ input }) => { throw new Error('Not implemented') })
