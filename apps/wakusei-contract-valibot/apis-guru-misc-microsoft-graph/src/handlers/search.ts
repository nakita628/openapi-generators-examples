import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSearch = os.getSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSearch = os.patchSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchMicrosoftGraphQuery = os.postSearchMicrosoftGraphQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
