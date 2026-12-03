import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries =
  os.postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
