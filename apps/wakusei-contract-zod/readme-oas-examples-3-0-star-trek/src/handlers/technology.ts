import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTechnology = os.getTechnology.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTechnologySearch = os.getTechnologySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTechnologySearch = os.postTechnologySearch.handler(async ({ input }) => { throw new Error('Not implemented') })
