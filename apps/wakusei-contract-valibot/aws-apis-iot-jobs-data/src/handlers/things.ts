import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getThingsThingNameJobsJobId = os.getThingsThingNameJobsJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postThingsThingNameJobsJobId = os.postThingsThingNameJobsJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getThingsThingNameJobs = os.getThingsThingNameJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putThingsThingNameJobsNext = os.putThingsThingNameJobsNext.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
