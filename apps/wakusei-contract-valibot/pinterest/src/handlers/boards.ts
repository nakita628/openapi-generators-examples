import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBoards = os.getBoards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBoards = os.postBoards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBoardsBoardId = os.getBoardsBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBoardsBoardId = os.deleteBoardsBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBoardsBoardId = os.patchBoardsBoardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBoardsBoardIdPins = os.getBoardsBoardIdPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBoardsBoardIdSections = os.getBoardsBoardIdSections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBoardsBoardIdSections = os.postBoardsBoardIdSections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBoardsBoardIdSectionsSectionId = os.deleteBoardsBoardIdSectionsSectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBoardsBoardIdSectionsSectionId = os.patchBoardsBoardIdSectionsSectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBoardsBoardIdSectionsSectionIdPins =
  os.getBoardsBoardIdSectionsSectionIdPins.handler(async ({ input }) => { throw new Error('Not implemented') })
