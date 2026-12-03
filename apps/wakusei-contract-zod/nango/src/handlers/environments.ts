import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvironments = os.getEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvironments = os.postEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentsEnvironmentUuid = os.getEnvironmentsEnvironmentUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnvironmentsEnvironmentUuid = os.deleteEnvironmentsEnvironmentUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEnvironmentsEnvironmentUuid = os.patchEnvironmentsEnvironmentUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEnvironmentsEnvironmentUuidApiKeys =
  os.getEnvironmentsEnvironmentUuidApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvironmentsEnvironmentUuidApiKeys =
  os.postEnvironmentsEnvironmentUuidApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentsEnvironmentUuidApiKeysKeyUuid =
  os.getEnvironmentsEnvironmentUuidApiKeysKeyUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvironmentsEnvironmentUuidApiKeysKeyUuid =
  os.deleteEnvironmentsEnvironmentUuidApiKeysKeyUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEnvironmentsEnvironmentUuidApiKeysKeyUuid =
  os.patchEnvironmentsEnvironmentUuidApiKeysKeyUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
