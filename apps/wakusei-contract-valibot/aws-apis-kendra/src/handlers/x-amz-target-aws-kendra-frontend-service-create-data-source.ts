import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSKendraFrontendServiceCreateDataSource =
  os.postXAmzTargetAWSKendraFrontendServiceCreateDataSource.handler(async ({ input }) => { throw new Error('Not implemented') })
