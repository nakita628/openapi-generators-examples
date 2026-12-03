import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSecurityGroup = os.getActionCreateSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateSecurityGroup = os.postActionCreateSecurityGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
