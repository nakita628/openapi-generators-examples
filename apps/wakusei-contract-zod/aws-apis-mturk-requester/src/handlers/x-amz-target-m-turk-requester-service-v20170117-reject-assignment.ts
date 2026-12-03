import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMTurkRequesterServiceV20170117RejectAssignment =
  os.postXAmzTargetMTurkRequesterServiceV20170117RejectAssignment.handler(async ({ input }) => { throw new Error('Not implemented') })
