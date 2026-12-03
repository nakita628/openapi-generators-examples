import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEdgeJobs = os.getEdgeJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeJobsId = os.getEdgeJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEdgeJobsId = os.putEdgeJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEdgeJobsId = os.deleteEdgeJobsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeJobsIdFile = os.getEdgeJobsIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeJobsIdTasks = os.getEdgeJobsIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEdgeJobsIdTasksTaskIDLogs = os.getEdgeJobsIdTasksTaskIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEdgeJobsIdTasksTaskIDLogs = os.postEdgeJobsIdTasksTaskIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEdgeJobsIdTasksTaskIDLogs = os.deleteEdgeJobsIdTasksTaskIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEdgeJobsCreateFile = os.postEdgeJobsCreateFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEdgeJobsCreateString = os.postEdgeJobsCreateString.handler(async ({ input }) => { throw new Error('Not implemented') })
