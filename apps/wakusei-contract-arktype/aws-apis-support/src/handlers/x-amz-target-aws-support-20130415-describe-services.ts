import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSSupport20130415DescribeServices =
  os.postXAmzTargetAWSSupport20130415DescribeServices.handler(async ({ input }) => { throw new Error('Not implemented') })
