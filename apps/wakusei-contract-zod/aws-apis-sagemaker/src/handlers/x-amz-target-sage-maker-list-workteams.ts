import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerListWorkteams = os.postXAmzTargetSageMakerListWorkteams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
