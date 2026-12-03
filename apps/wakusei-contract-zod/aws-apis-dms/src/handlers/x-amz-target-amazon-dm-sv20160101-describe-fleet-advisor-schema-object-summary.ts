import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary =
  os.postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
