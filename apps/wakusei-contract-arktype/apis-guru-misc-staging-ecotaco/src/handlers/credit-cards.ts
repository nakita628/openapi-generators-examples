import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreditCards = os.getCreditCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditCardsId = os.getCreditCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
