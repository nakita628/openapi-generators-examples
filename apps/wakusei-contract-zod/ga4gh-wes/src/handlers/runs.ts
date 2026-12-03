import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRuns = os.getRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRuns = os.postRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunsRunId = os.getRunsRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunsRunIdStatus = os.getRunsRunIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunsRunIdTasks = os.getRunsRunIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRunsRunIdTasksTaskId = os.getRunsRunIdTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRunsRunIdCancel = os.postRunsRunIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
