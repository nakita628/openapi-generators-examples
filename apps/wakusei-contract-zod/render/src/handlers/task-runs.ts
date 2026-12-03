import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskRuns = os.getTaskRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaskRuns = os.postTaskRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskRunsEvents = os.getTaskRunsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskRunsTaskRunId = os.getTaskRunsTaskRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTaskRunsTaskRunId = os.deleteTaskRunsTaskRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
