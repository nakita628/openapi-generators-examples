import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSrchWWorkspaceIndexSearchJob = os.getSrchWWorkspaceIndexSearchJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSrchIndexSearchServiceLogs = os.getSrchIndexSearchServiceLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSrchIndexSearchCountServiceLogs = os.getSrchIndexSearchCountServiceLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSrchIndexStorageDisk = os.getSrchIndexStorageDisk.handler(async ({ input }) => { throw new Error('Not implemented') })
