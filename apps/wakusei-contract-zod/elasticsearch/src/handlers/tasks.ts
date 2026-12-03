import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTasksCancel = os.postTasksCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTaskIdCancel = os.postTasksTaskIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskId = os.getTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasks = os.getTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
