import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteClientVpnRoute = os.getActionDeleteClientVpnRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteClientVpnRoute = os.postActionDeleteClientVpnRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
