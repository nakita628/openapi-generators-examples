import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun =
  os.postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
