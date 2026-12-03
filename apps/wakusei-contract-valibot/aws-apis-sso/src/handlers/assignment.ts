import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssignmentRolesXAmzSsoBearerTokenAccountId =
  os.getAssignmentRolesXAmzSsoBearerTokenAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAssignmentAccountsXAmzSsoBearerToken =
  os.getAssignmentAccountsXAmzSsoBearerToken.handler(async ({ input }) => { throw new Error('Not implemented') })
