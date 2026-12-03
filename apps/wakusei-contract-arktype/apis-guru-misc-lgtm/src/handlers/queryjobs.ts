import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postQueryjobs = os.postQueryjobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryjobsQueryjobId = os.getQueryjobsQueryjobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueryjobsQueryjobIdResults = os.getQueryjobsQueryjobIdResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueryjobsQueryjobIdResultsProjectId =
  os.getQueryjobsQueryjobIdResultsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
