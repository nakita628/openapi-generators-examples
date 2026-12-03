import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType =
  os.postXAmzTargetMTurkRequesterServiceV20170117CreateHITWithHITType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
