import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateServiceLinkedRole = os.getActionCreateServiceLinkedRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateServiceLinkedRole = os.postActionCreateServiceLinkedRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
