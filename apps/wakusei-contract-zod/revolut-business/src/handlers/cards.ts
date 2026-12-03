import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCards = os.getCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCards = os.postCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsCardId = os.getCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardsCardId = os.deleteCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCardsCardId = os.patchCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsCardIdContacts = os.putCardsCardIdContacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardsCardIdReferences = os.putCardsCardIdReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsCardIdFreeze = os.postCardsCardIdFreeze.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsCardIdUnfreeze = os.postCardsCardIdUnfreeze.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsCardIdLock = os.postCardsCardIdLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCardsCardIdUnlock = os.postCardsCardIdUnlock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCardsCardIdSensitiveDetails = os.getCardsCardIdSensitiveDetails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
