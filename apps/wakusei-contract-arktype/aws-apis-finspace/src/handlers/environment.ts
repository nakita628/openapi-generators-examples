import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvironment = os.getEnvironment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvironment = os.postEnvironment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentEnvironmentId = os.getEnvironmentEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEnvironmentEnvironmentId = os.putEnvironmentEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnvironmentEnvironmentId = os.deleteEnvironmentEnvironmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
