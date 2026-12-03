import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateServiceAccessPolicies = os.getActionUpdateServiceAccessPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateServiceAccessPolicies =
  os.postActionUpdateServiceAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
