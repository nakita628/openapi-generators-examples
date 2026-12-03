import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationCancelJobActionCancelJob = os.getOperationCancelJobActionCancelJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOperationCancelJobActionCancelJob =
  os.postOperationCancelJobActionCancelJob.handler(async ({ input }) => { throw new Error('Not implemented') })
