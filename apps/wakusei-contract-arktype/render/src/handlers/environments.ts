import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvironments = os.getEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvironments = os.postEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentsEnvironmentId = os.getEnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnvironmentsEnvironmentId = os.deleteEnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEnvironmentsEnvironmentId = os.patchEnvironmentsEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEnvironmentsEnvironmentIdResources =
  os.postEnvironmentsEnvironmentIdResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvironmentsEnvironmentIdResources =
  os.deleteEnvironmentsEnvironmentIdResources.handler(async ({ input }) => { throw new Error('Not implemented') })
