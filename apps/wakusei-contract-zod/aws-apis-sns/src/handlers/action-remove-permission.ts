import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRemovePermission = os.getActionRemovePermission.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRemovePermission = os.postActionRemovePermission.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
