import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScheduledTasks = os.getScheduledTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScheduledTasksRunningTaskId = os.postScheduledTasksRunningTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScheduledTasksRunningTaskId = os.deleteScheduledTasksRunningTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScheduledTasksTaskId = os.getScheduledTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScheduledTasksTaskIdTriggers = os.postScheduledTasksTaskIdTriggers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
