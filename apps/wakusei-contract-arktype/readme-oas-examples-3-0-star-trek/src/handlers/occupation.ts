import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOccupation = os.getOccupation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOccupationSearch = os.getOccupationSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOccupationSearch = os.postOccupationSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
