import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTasks = os.getTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTasks = os.deleteTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksCancel = os.postTasksCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTaskUid = os.getTasksTaskUid.handler(async ({ input }) => { throw new Error('Not implemented') })
