import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetFmrsServiceCreateAgent = os.postXAmzTargetFmrsServiceCreateAgent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
