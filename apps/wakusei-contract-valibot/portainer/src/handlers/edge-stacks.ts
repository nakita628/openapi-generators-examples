import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEdgeStacks = os.getEdgeStacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeStacksId = os.getEdgeStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEdgeStacksId = os.putEdgeStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEdgeStacksId = os.deleteEdgeStacksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeStacksIdFile = os.getEdgeStacksIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEdgeStacksIdStatus = os.putEdgeStacksIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEdgeStacksCreateFile = os.postEdgeStacksCreateFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEdgeStacksCreateRepository = os.postEdgeStacksCreateRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEdgeStacksCreateString = os.postEdgeStacksCreateString.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
