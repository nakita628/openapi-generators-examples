import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSecurityGroup = os.getActionDeleteSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteSecurityGroup = os.postActionDeleteSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
