import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPeopleUpdatesIdStartDate = os.getPeopleUpdatesIdStartDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPeopleUpdatesStartDate = os.getPeopleUpdatesStartDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPeopleId = os.getPeopleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdListsTypeSort = os.getPeopleIdListsTypeSort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdMovies = os.getPeopleIdMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPeopleIdShows = os.getPeopleIdShows.handler(async ({ input }) => { throw new Error('Not implemented') })
