import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShieldLists = os.getShieldLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShieldLists = os.postShieldLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShieldListsShieldListId = os.getShieldListsShieldListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putShieldListsShieldListId = os.putShieldListsShieldListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteShieldListsShieldListId = os.deleteShieldListsShieldListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
