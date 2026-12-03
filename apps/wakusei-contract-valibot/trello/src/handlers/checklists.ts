import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postChecklists = os.postChecklists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecklistsId = os.getChecklistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChecklistsId = os.putChecklistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChecklistsId = os.deleteChecklistsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecklistsIdField = os.getChecklistsIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChecklistsIdField = os.putChecklistsIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecklistsIdBoard = os.getChecklistsIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecklistsIdCards = os.getChecklistsIdCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChecklistsIdCheckItems = os.getChecklistsIdCheckItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postChecklistsIdCheckItems = os.postChecklistsIdCheckItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getChecklistsIdCheckItemsIdCheckItem = os.getChecklistsIdCheckItemsIdCheckItem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteChecklistsIdCheckItemsIdCheckItem =
  os.deleteChecklistsIdCheckItemsIdCheckItem.handler(async ({ input }) => { throw new Error('Not implemented') })
