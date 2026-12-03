import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSets = os.getSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSetsSet = os.getSetsSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSetsSetCardLocalId = os.getSetsSetCardLocalId.handler(async ({ input }) => { throw new Error('Not implemented') })
