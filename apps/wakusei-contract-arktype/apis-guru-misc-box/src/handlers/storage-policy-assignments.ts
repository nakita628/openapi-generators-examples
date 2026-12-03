import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStoragePolicyAssignments = os.getStoragePolicyAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStoragePolicyAssignments = os.postStoragePolicyAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStoragePolicyAssignmentsStoragePolicyAssignmentId =
  os.getStoragePolicyAssignmentsStoragePolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStoragePolicyAssignmentsStoragePolicyAssignmentId =
  os.putStoragePolicyAssignmentsStoragePolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStoragePolicyAssignmentsStoragePolicyAssignmentId =
  os.deleteStoragePolicyAssignmentsStoragePolicyAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
