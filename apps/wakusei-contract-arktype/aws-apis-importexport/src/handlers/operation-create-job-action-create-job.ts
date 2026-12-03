import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOperationCreateJobActionCreateJob = os.getOperationCreateJobActionCreateJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOperationCreateJobActionCreateJob =
  os.postOperationCreateJobActionCreateJob.handler(async ({ input }) => { throw new Error('Not implemented') })
