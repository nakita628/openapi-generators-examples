import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getListsId = os.getListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsId = os.putListsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLists = os.postLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListsIdArchiveAllCards = os.postListsIdArchiveAllCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postListsIdMoveAllCards = os.postListsIdMoveAllCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdClosed = os.putListsIdClosed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdIdBoard = os.putListsIdIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdField = os.putListsIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdActions = os.getListsIdActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdBoard = os.getListsIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdCards = os.getListsIdCards.handler(async ({ input }) => { throw new Error('Not implemented') })
