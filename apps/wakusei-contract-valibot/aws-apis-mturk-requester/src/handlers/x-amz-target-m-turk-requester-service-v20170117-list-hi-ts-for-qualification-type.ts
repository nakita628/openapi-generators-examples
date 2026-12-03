import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType =
  os.postXAmzTargetMTurkRequesterServiceV20170117ListHITsForQualificationType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
