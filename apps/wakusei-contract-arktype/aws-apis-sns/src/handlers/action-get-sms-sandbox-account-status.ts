import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetSMSSandboxAccountStatus = os.getActionGetSMSSandboxAccountStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetSMSSandboxAccountStatus = os.postActionGetSMSSandboxAccountStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
