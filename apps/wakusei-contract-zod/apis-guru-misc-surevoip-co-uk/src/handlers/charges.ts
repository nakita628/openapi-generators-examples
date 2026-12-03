import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCharges = os.getCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCharges = os.postCharges.handler(async ({ input }) => { throw new Error('Not implemented') })
