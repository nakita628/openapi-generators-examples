import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments =
  os.postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
