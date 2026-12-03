import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteIndexerDeleteIdxName = os.deleteIndexerDeleteIdxName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIndexerStorage = os.getIndexerStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIndexerStatus = os.getIndexerStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
