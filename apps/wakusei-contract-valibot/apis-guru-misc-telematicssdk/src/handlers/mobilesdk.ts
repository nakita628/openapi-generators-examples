import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMobilesdkStageTrackGetTrackV1 = os.getMobilesdkStageTrackGetTrackV1.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
