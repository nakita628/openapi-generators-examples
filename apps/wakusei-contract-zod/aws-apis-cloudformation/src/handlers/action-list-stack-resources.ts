import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListStackResources = os.getActionListStackResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListStackResources = os.postActionListStackResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
