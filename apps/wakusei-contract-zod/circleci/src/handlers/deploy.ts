import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeployEnvironments = os.getDeployEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeployEnvironmentsEnvironmentId = os.getDeployEnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeployComponents = os.getDeployComponents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeployComponentsComponentId = os.getDeployComponentsComponentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDeployComponentsComponentIdVersions =
  os.getDeployComponentsComponentIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
