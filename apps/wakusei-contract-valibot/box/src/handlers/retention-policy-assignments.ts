import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRetentionPolicyAssignments = os.postRetentionPolicyAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentId =
  os.getRetentionPolicyAssignmentsRetentionPolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId =
  os.deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention =
  os.getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention =
  os.getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
