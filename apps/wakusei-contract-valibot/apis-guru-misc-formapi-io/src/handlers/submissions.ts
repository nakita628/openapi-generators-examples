import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSubmissions = os.getSubmissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSubmissionsBatches = os.postSubmissionsBatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubmissionsBatchesSubmissionBatchId =
  os.getSubmissionsBatchesSubmissionBatchId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSubmissionsSubmissionId = os.getSubmissionsSubmissionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSubmissionsSubmissionId = os.deleteSubmissionsSubmissionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
