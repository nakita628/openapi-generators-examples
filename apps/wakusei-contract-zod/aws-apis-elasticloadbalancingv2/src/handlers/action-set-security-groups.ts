import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSetSecurityGroups = os.getActionSetSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSetSecurityGroups = os.postActionSetSecurityGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
