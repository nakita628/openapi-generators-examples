import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateIpamScope = os.getActionCreateIpamScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateIpamScope = os.postActionCreateIpamScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
