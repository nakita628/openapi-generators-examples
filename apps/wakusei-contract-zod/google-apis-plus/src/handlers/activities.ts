import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActivities = os.getActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActivitiesActivityId = os.getActivitiesActivityId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActivitiesActivityIdComments = os.getActivitiesActivityIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActivitiesActivityIdPeopleCollection =
  os.getActivitiesActivityIdPeopleCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
