import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSMSSandboxPhoneNumber = os.getActionCreateSMSSandboxPhoneNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateSMSSandboxPhoneNumber =
  os.postActionCreateSMSSandboxPhoneNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
