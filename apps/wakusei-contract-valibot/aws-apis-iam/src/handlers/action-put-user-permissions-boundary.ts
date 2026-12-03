import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutUserPermissionsBoundary = os.getActionPutUserPermissionsBoundary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionPutUserPermissionsBoundary = os.postActionPutUserPermissionsBoundary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
