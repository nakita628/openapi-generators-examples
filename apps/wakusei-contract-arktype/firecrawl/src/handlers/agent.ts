import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAgent = os.getAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAgent = os.postAgent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentJobId = os.getAgentJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAgentJobId = os.deleteAgentJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentJobIdTrace = os.getAgentJobIdTrace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAgentJobIdSnapshotsSnapshotId = os.getAgentJobIdSnapshotsSnapshotId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
