import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActivities = os.getActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActivities = os.postActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActivitiesStatistics = os.getActivitiesStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteActivitiesId = os.deleteActivitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
