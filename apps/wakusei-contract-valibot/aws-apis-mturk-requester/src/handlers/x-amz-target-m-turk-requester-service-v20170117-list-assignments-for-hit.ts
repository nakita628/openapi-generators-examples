import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT =
  os.postXAmzTargetMTurkRequesterServiceV20170117ListAssignmentsForHIT.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
