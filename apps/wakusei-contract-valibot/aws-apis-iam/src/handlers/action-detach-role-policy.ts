import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachRolePolicy = os.getActionDetachRolePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachRolePolicy = os.postActionDetachRolePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
