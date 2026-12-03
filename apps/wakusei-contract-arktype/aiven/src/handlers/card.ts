import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCard = os.getCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCard = os.postCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCardCardId = os.putCardCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCardCardId = os.deleteCardCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
