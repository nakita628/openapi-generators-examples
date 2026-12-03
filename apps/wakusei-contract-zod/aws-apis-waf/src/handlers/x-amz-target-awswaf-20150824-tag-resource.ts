import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSWAF20150824TagResource =
  os.postXAmzTargetAWSWAF20150824TagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
