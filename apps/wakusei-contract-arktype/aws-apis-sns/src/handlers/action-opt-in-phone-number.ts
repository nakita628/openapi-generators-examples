import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionOptInPhoneNumber = os.getActionOptInPhoneNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionOptInPhoneNumber = os.postActionOptInPhoneNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
