import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSSupport20130415DescribeSeverityLevels =
  os.postXAmzTargetAWSSupport20130415DescribeSeverityLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
