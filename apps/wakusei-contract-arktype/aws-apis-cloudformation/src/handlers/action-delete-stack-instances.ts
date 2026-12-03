import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteStackInstances = os.getActionDeleteStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteStackInstances = os.postActionDeleteStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
