import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionVerifySMSSandboxPhoneNumber = os.getActionVerifySMSSandboxPhoneNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionVerifySMSSandboxPhoneNumber =
  os.postActionVerifySMSSandboxPhoneNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
