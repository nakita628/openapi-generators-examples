import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCards = os.getCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCards = os.postCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsCardId = os.getCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsCardId = os.postCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsCardId = os.deleteCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsCardIdOrders = os.getCardsCardIdOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsCardIdOrders = os.postCardsCardIdOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
