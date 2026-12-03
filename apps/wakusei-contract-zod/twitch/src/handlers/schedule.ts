import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchedule = os.getSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScheduleIcalendar = os.getScheduleIcalendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchScheduleSettings = os.patchScheduleSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScheduleSegment = os.postScheduleSegment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScheduleSegment = os.deleteScheduleSegment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchScheduleSegment = os.patchScheduleSegment.handler(async ({ input }) => { throw new Error('Not implemented') })
