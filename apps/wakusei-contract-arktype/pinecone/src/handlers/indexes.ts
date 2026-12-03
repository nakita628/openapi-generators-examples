import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndexes = os.getIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndexes = os.postIndexes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIndexesIndexName = os.getIndexesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIndexesIndexName = os.deleteIndexesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchIndexesIndexName = os.patchIndexesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIndexesIndexNameBackups = os.getIndexesIndexNameBackups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIndexesIndexNameBackups = os.postIndexesIndexNameBackups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIndexesCreateForModel = os.postIndexesCreateForModel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
