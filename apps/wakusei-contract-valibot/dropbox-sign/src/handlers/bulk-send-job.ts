import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBulkSendJobBulkSendJobId = os.getBulkSendJobBulkSendJobId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBulkSendJobList = os.getBulkSendJobList.handler(async ({ input }) => { throw new Error('Not implemented') })
