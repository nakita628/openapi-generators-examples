import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1ViolatingSites = os.getV1ViolatingSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
