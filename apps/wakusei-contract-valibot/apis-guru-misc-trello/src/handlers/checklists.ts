import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChecklists = os.postChecklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecklistsIdChecklist = os.getChecklistsIdChecklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChecklistsIdChecklist = os.putChecklistsIdChecklist.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChecklistsIdChecklist = os.deleteChecklistsIdChecklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistBoard = os.getChecklistsIdChecklistBoard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistBoardField = os.getChecklistsIdChecklistBoardField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistCards = os.getChecklistsIdChecklistCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistCardsFilter = os.getChecklistsIdChecklistCardsFilter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistCheckItems = os.getChecklistsIdChecklistCheckItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChecklistsIdChecklistCheckItems = os.postChecklistsIdChecklistCheckItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistCheckItemsIdCheckItem =
  os.getChecklistsIdChecklistCheckItemsIdCheckItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChecklistsIdChecklistCheckItemsIdCheckItem =
  os.deleteChecklistsIdChecklistCheckItemsIdCheckItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChecklistsIdChecklistIdCard = os.putChecklistsIdChecklistIdCard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChecklistsIdChecklistName = os.putChecklistsIdChecklistName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putChecklistsIdChecklistPos = os.putChecklistsIdChecklistPos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdChecklistField = os.getChecklistsIdChecklistField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
