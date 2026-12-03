import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventsYear = os.getEventsYear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsYearKeys = os.getEventsYearKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsYearSimple = os.getEventsYearSimple.handler(async ({ input }) => { throw new Error('Not implemented') })
