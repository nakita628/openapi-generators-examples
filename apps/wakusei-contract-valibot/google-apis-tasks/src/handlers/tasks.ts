import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTasksV1ListsTasklistClear = os.postTasksV1ListsTasklistClear.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksV1ListsTasklistTasks = os.getTasksV1ListsTasklistTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTasksV1ListsTasklistTasks = os.postTasksV1ListsTasklistTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksV1ListsTasklistTasksTask = os.getTasksV1ListsTasklistTasksTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTasksV1ListsTasklistTasksTask = os.putTasksV1ListsTasklistTasksTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTasksV1ListsTasklistTasksTask = os.deleteTasksV1ListsTasklistTasksTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTasksV1ListsTasklistTasksTask = os.patchTasksV1ListsTasklistTasksTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTasksV1ListsTasklistTasksTaskMove =
  os.postTasksV1ListsTasklistTasksTaskMove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksV1UsersMeLists = os.getTasksV1UsersMeLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksV1UsersMeLists = os.postTasksV1UsersMeLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksV1UsersMeListsTasklist = os.getTasksV1UsersMeListsTasklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTasksV1UsersMeListsTasklist = os.putTasksV1UsersMeListsTasklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTasksV1UsersMeListsTasklist = os.deleteTasksV1UsersMeListsTasklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTasksV1UsersMeListsTasklist = os.patchTasksV1UsersMeListsTasklist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
