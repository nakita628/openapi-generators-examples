import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateUserGroup = os.getActionCreateUserGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateUserGroup = os.postActionCreateUserGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
