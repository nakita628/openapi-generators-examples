import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssumeRoleWithWebIdentity = os.getActionAssumeRoleWithWebIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssumeRoleWithWebIdentity = os.postActionAssumeRoleWithWebIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
