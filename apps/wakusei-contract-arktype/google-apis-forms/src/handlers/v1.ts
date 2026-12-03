import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Forms = os.postV1Forms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FormsFormId = os.getV1FormsFormId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FormsFormIdResponses = os.getV1FormsFormIdResponses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FormsFormIdResponsesResponseId = os.getV1FormsFormIdResponsesResponseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FormsFormIdWatches = os.getV1FormsFormIdWatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1FormsFormIdWatches = os.postV1FormsFormIdWatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1FormsFormIdWatchesWatchId = os.deleteV1FormsFormIdWatchesWatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FormsFormIdWatchesWatchIdRenew = os.postV1FormsFormIdWatchesWatchIdRenew.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1FormsFormIdBatchUpdate = os.postV1FormsFormIdBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
