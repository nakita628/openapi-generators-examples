import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBSecurityGroup = os.getActionCreateDBSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBSecurityGroup = os.postActionCreateDBSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
