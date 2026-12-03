import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionComposeEnvironments = os.getActionComposeEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionComposeEnvironments = os.postActionComposeEnvironments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
