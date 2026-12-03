import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListPhoneNumbersOptedOut = os.getActionListPhoneNumbersOptedOut.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListPhoneNumbersOptedOut = os.postActionListPhoneNumbersOptedOut.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
