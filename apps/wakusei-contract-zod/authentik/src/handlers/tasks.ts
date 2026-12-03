import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTasksSchedules = os.getTasksSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksSchedulesId = os.getTasksSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTasksSchedulesId = os.putTasksSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTasksSchedulesId = os.patchTasksSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksSchedulesIdSend = os.postTasksSchedulesIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTasks = os.getTasksTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksTasksMessageId = os.getTasksTasksMessageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTasksTasksMessageIdRetry = os.postTasksTasksMessageIdRetry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTasksTasksStatus = os.getTasksTasksStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTasksWorkers = os.getTasksWorkers.handler(async ({ input }) => { throw new Error('Not implemented') })
