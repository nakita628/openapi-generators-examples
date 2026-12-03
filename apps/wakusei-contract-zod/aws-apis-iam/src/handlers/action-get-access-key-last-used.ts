import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAccessKeyLastUsed = os.getActionGetAccessKeyLastUsed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetAccessKeyLastUsed = os.postActionGetAccessKeyLastUsed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
