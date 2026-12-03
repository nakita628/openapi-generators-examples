import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoleAssignments = os.getRoleAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoleAssignments = os.postRoleAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoleAssignmentsAssignmentId = os.getRoleAssignmentsAssignmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRoleAssignmentsAssignmentId = os.deleteRoleAssignmentsAssignmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
