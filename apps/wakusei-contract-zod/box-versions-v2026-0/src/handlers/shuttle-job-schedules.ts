import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttleJobSchedules = os.getShuttleJobSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShuttleJobSchedules = os.postShuttleJobSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShuttleJobSchedulesShuttleJobScheduleId =
  os.getShuttleJobSchedulesShuttleJobScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putShuttleJobSchedulesShuttleJobScheduleId =
  os.putShuttleJobSchedulesShuttleJobScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteShuttleJobSchedulesShuttleJobScheduleId =
  os.deleteShuttleJobSchedulesShuttleJobScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
