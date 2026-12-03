import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTextStructureFindFieldStructure = os.getTextStructureFindFieldStructure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTextStructureFindMessageStructure = os.getTextStructureFindMessageStructure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTextStructureFindMessageStructure =
  os.postTextStructureFindMessageStructure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTextStructureFindStructure = os.postTextStructureFindStructure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTextStructureTestGrokPattern = os.getTextStructureTestGrokPattern.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTextStructureTestGrokPattern = os.postTextStructureTestGrokPattern.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
