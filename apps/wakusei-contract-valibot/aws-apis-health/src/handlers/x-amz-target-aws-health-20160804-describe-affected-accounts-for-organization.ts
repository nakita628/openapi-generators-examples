import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization =
  os.postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganization.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
