import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20190729CreateWebACL =
  os.postXAmzTargetAWSWAF20190729CreateWebACL.handler(async ({ input }) => { throw new Error('Not implemented') })
