import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCards = os.getCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsCardId = os.getCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
