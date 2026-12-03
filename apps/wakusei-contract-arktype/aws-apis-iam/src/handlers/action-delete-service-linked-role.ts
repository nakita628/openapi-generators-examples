import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteServiceLinkedRole = os.getActionDeleteServiceLinkedRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteServiceLinkedRole = os.postActionDeleteServiceLinkedRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
