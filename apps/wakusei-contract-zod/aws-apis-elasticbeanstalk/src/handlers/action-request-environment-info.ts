import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRequestEnvironmentInfo = os.getActionRequestEnvironmentInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRequestEnvironmentInfo = os.postActionRequestEnvironmentInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
