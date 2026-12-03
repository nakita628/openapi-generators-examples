import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBSecurityGroup = os.getActionDeleteDBSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteDBSecurityGroup = os.postActionDeleteDBSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
