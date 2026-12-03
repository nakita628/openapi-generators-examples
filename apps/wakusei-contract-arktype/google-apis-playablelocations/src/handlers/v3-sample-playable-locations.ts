import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV3SamplePlayableLocations = os.postV3SamplePlayableLocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
