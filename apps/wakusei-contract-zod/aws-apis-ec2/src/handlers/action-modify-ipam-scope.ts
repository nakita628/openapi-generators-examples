import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyIpamScope = os.getActionModifyIpamScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyIpamScope = os.postActionModifyIpamScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
