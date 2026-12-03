import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDiscoursePostEventEventsJson = os.getDiscoursePostEventEventsJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoursePostEventEventsIcs = os.getDiscoursePostEventEventsIcs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
