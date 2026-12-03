import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearchBoards = os.getSearchBoards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPartnerPins = os.getSearchPartnerPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchPins = os.getSearchPins.handler(async ({ input }) => { throw new Error('Not implemented') })
