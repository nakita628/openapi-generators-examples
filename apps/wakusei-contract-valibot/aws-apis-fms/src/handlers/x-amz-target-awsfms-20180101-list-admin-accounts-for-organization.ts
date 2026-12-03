import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization =
  os.postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
