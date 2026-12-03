import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses =
  os.postXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
