import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getThingRegistrationTasksTaskId = os.getThingRegistrationTasksTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getThingRegistrationTasksTaskIdReportsReportType =
  os.getThingRegistrationTasksTaskIdReportsReportType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getThingRegistrationTasks = os.getThingRegistrationTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postThingRegistrationTasks = os.postThingRegistrationTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putThingRegistrationTasksTaskIdCancel =
  os.putThingRegistrationTasksTaskIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
