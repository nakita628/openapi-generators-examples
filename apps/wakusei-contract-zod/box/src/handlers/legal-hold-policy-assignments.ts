import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLegalHoldPolicyAssignments = os.getLegalHoldPolicyAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postLegalHoldPolicyAssignments = os.postLegalHoldPolicyAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId =
  os.getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId =
  os.deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold =
  os.getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold =
  os.getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
