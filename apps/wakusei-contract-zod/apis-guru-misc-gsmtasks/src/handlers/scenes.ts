import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScenesDashboard = os.getScenesDashboard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScenesOrderList = os.getScenesOrderList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScenesRecurrenceList = os.getScenesRecurrenceList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScenesTaskList = os.getScenesTaskList.handler(async ({ input }) => { throw new Error('Not implemented') })
