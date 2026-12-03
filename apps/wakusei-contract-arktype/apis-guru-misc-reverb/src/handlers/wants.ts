import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWants = os.getWants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWantsId = os.putWantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWantsId = os.deleteWantsId.handler(async ({ input }) => { throw new Error('Not implemented') })
