import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionVerifyEmailAddress = os.getActionVerifyEmailAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionVerifyEmailAddress = os.postActionVerifyEmailAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
