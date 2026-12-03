import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListStackInstances = os.getActionListStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListStackInstances = os.postActionListStackInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
