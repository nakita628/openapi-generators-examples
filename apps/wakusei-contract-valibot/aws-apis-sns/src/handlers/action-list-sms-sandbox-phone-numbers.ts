import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListSMSSandboxPhoneNumbers = os.getActionListSMSSandboxPhoneNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListSMSSandboxPhoneNumbers = os.postActionListSMSSandboxPhoneNumbers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
