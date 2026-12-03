import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTaskAssignments = os.postTaskAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskAssignmentsTaskAssignmentId = os.getTaskAssignmentsTaskAssignmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTaskAssignmentsTaskAssignmentId = os.putTaskAssignmentsTaskAssignmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTaskAssignmentsTaskAssignmentId =
  os.deleteTaskAssignmentsTaskAssignmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
