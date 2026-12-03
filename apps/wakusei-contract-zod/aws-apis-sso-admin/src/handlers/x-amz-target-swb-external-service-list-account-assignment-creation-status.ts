import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatus =
  os.postXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatus.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
