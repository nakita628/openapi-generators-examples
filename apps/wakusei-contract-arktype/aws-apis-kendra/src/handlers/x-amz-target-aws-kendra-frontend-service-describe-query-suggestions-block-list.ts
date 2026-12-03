import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList =
  os.postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
