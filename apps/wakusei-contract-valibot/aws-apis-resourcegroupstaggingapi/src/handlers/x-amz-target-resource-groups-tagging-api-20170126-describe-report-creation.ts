import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation =
  os.postXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
