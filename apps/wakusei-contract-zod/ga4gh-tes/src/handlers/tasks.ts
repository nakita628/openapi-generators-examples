import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTasks = os.getTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasks = os.postTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksId = os.getTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksIdCancel = os.postTasksIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
