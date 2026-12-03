import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest =
  os.postXAmzTargetMTurkRequesterServiceV20170117RejectQualificationRequest.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
