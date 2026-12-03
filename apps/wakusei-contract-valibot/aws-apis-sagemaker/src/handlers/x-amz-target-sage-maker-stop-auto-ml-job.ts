import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerStopAutoMLJob = os.postXAmzTargetSageMakerStopAutoMLJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
