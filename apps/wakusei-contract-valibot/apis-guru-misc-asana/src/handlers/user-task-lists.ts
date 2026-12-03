import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserTaskListsUserTaskListGid = os.getUserTaskListsUserTaskListGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserTaskListsUserTaskListGidTasks = os.getUserTaskListsUserTaskListGidTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
