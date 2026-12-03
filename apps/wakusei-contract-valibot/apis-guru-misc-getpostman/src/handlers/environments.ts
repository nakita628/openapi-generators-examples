import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvironments = os.getEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvironments = os.postEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvironmentsEnvironmentUid = os.getEnvironmentsEnvironmentUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEnvironmentsEnvironmentUid = os.putEnvironmentsEnvironmentUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEnvironmentsEnvironmentUid = os.deleteEnvironmentsEnvironmentUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
