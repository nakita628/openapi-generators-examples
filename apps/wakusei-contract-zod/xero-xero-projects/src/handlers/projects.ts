import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjects = os.getProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjects = os.postProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectId = os.getProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProjectsProjectId = os.putProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchProjectsProjectId = os.patchProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdTasks = os.getProjectsProjectIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectsProjectIdTasks = os.postProjectsProjectIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdTasksTaskId = os.getProjectsProjectIdTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdTasksTaskId = os.putProjectsProjectIdTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProjectsProjectIdTasksTaskId = os.deleteProjectsProjectIdTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdTime = os.getProjectsProjectIdTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsProjectIdTime = os.postProjectsProjectIdTime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdTimeTimeEntryId = os.getProjectsProjectIdTimeTimeEntryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdTimeTimeEntryId = os.putProjectsProjectIdTimeTimeEntryId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProjectsProjectIdTimeTimeEntryId =
  os.deleteProjectsProjectIdTimeTimeEntryId.handler(async ({ input }) => { throw new Error('Not implemented') })
