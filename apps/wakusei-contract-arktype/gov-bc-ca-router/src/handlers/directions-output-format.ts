import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDirectionsOutputFormat = os.getDirectionsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDirectionsOutputFormat = os.postDirectionsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
