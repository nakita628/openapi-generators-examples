import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMetastoreV1CompactionServiceDeleteDatasets =
  os.postMetastoreV1CompactionServiceDeleteDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetastoreV1CompactionServiceListCompactionJobs =
  os.postMetastoreV1CompactionServiceListCompactionJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetastoreV1CompactionServicePollCompactionJobs =
  os.postMetastoreV1CompactionServicePollCompactionJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
