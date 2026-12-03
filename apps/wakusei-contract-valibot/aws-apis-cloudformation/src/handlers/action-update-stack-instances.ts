import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateStackInstances = os.getActionUpdateStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateStackInstances = os.postActionUpdateStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
