import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization =
  os.postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganization.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
