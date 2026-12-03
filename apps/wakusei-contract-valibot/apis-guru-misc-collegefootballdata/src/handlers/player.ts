import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlayerPortal = os.getPlayerPortal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayerReturning = os.getPlayerReturning.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayerSearch = os.getPlayerSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayerUsage = os.getPlayerUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
