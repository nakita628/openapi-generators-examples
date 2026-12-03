import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMacieServiceListS3Resources =
  os.postXAmzTargetMacieServiceListS3Resources.handler(async ({ input }) => { throw new Error('Not implemented') })
