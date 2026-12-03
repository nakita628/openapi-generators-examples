import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchedules = os.getSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchedules = os.postSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchedulesName = os.getSchedulesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSchedulesName = os.putSchedulesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSchedulesName = os.deleteSchedulesName.handler(async ({ input }) => { throw new Error('Not implemented') })
