import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeploymentDeploymentID = os.getDeploymentDeploymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeploymentAllocationHealthDeploymentID =
  os.postDeploymentAllocationHealthDeploymentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeploymentAllocationsDeploymentID = os.getDeploymentAllocationsDeploymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeploymentFailDeploymentID = os.postDeploymentFailDeploymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeploymentPauseDeploymentID = os.postDeploymentPauseDeploymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeploymentPromoteDeploymentID = os.postDeploymentPromoteDeploymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeploymentUnblockDeploymentID = os.postDeploymentUnblockDeploymentID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
