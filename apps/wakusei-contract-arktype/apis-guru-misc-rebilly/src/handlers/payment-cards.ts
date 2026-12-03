import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentCards = os.getPaymentCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentCards = os.postPaymentCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentCardsId = os.getPaymentCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPaymentCardsId = os.putPaymentCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPaymentCardsId = os.patchPaymentCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentCardsIdDeactivation = os.postPaymentCardsIdDeactivation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
