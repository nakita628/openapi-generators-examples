import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFileRequestsFileRequestId = os.getFileRequestsFileRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putFileRequestsFileRequestId = os.putFileRequestsFileRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteFileRequestsFileRequestId = os.deleteFileRequestsFileRequestId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFileRequestsFileRequestIdCopy = os.postFileRequestsFileRequestIdCopy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
