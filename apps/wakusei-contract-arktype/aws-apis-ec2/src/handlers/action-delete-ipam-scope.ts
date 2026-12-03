import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteIpamScope = os.getActionDeleteIpamScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteIpamScope = os.postActionDeleteIpamScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
