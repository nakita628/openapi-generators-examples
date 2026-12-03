import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAccessKeyInfo = os.getActionGetAccessKeyInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetAccessKeyInfo = os.postActionGetAccessKeyInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
