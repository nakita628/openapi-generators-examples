import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTasks = os.postTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskId = os.getTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTasksTaskId = os.putTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasksTaskId = os.deleteTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskIdAssignments = os.getTasksTaskIdAssignments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
