import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCheckDNSAvailability = os.getActionCheckDNSAvailability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCheckDNSAvailability = os.postActionCheckDNSAvailability.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
