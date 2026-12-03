import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPoliciesGrantingServiceAccess =
  os.getActionListPoliciesGrantingServiceAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListPoliciesGrantingServiceAccess =
  os.postActionListPoliciesGrantingServiceAccess.handler(async ({ input }) => { throw new Error('Not implemented') })
