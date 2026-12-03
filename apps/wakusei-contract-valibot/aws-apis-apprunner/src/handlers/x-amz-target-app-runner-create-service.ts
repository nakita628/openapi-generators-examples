import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAppRunnerCreateService = os.postXAmzTargetAppRunnerCreateService.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
