import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTasksTaskIDRuns = os.getTasksTaskIDRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIDRuns = os.postTasksTaskIDRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskIDRunsRunID = os.getTasksTaskIDRunsRunID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasksTaskIDRunsRunID = os.deleteTasksTaskIDRunsRunID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTasksTaskIDRunsRunIDRetry = os.postTasksTaskIDRunsRunIDRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIDLogs = os.getTasksTaskIDLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskIDRunsRunIDLogs = os.getTasksTaskIDRunsRunIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIDLabels = os.getTasksTaskIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIDLabels = os.postTasksTaskIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasksTaskIDLabelsLabelID = os.deleteTasksTaskIDLabelsLabelID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIDMembers = os.getTasksTaskIDMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIDMembers = os.postTasksTaskIDMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasksTaskIDMembersUserID = os.deleteTasksTaskIDMembersUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTaskIDOwners = os.getTasksTaskIDOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIDOwners = os.postTasksTaskIDOwners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasksTaskIDOwnersUserID = os.deleteTasksTaskIDOwnersUserID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasks = os.getTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasks = os.postTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskID = os.getTasksTaskID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasksTaskID = os.deleteTasksTaskID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTasksTaskID = os.patchTasksTaskID.handler(async ({ input }) => { throw new Error('Not implemented') })
