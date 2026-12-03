import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachRolePolicy = os.getActionAttachRolePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachRolePolicy = os.postActionAttachRolePolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
