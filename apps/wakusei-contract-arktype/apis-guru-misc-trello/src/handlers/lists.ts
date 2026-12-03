import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLists = os.postLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdList = os.getListsIdList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdList = os.putListsIdList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdListActions = os.getListsIdListActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListsIdListArchiveAllCards = os.postListsIdListArchiveAllCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getListsIdListBoard = os.getListsIdListBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdListBoardField = os.getListsIdListBoardField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdListCards = os.getListsIdListCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListsIdListCards = os.postListsIdListCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdListCardsFilter = os.getListsIdListCardsFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putListsIdListClosed = os.putListsIdListClosed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdListIdBoard = os.putListsIdListIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postListsIdListMoveAllCards = os.postListsIdListMoveAllCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putListsIdListName = os.putListsIdListName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdListPos = os.putListsIdListPos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putListsIdListSubscribed = os.putListsIdListSubscribed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getListsIdListField = os.getListsIdListField.handler(async ({ input }) => { throw new Error('Not implemented') })
