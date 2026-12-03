import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCalendars = os.getCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCalendars = os.postCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCalendarsId = os.putCalendarsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCalendarsId = os.deleteCalendarsId.handler(async ({ input }) => { throw new Error('Not implemented') })
