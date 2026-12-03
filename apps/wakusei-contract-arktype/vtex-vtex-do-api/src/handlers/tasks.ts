import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTasks = os.getTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasks = os.postTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskId = os.getTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTasksTaskId = os.putTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIdComments = os.postTasksTaskIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
