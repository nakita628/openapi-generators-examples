import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchedule = os.getSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchedule = os.postSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScheduleScheduleId = os.getScheduleScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScheduleScheduleId = os.putScheduleScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScheduleScheduleId = os.deleteScheduleScheduleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScheduleScheduleIdDownloadResultFile =
  os.getScheduleScheduleIdDownloadResultFile.handler(async ({ input }) => { throw new Error('Not implemented') })
