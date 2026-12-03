import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDockerEnvironmentIdContainersContainerIdGpus =
  os.getDockerEnvironmentIdContainersContainerIdGpus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDockerEnvironmentIdDashboard = os.getDockerEnvironmentIdDashboard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDockerEnvironmentIdImages = os.getDockerEnvironmentIdImages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
