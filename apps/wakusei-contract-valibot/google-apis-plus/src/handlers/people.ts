import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPeople = os.getPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleUserId = os.getPeopleUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleUserIdActivitiesCollection = os.getPeopleUserIdActivitiesCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPeopleUserIdPeopleCollection = os.getPeopleUserIdPeopleCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
