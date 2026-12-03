import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetSavedRevisionsCount = os.getGetSavedRevisionsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGetSavedRevisionsCount = os.postGetSavedRevisionsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
