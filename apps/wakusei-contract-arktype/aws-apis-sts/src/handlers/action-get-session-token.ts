import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSessionToken = os.getActionGetSessionToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetSessionToken = os.postActionGetSessionToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
