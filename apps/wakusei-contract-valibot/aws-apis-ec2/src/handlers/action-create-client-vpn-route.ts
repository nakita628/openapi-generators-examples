import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateClientVpnRoute = os.getActionCreateClientVpnRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateClientVpnRoute = os.postActionCreateClientVpnRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
