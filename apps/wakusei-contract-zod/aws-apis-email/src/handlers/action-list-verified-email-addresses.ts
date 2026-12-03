import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListVerifiedEmailAddresses = os.getActionListVerifiedEmailAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListVerifiedEmailAddresses = os.postActionListVerifiedEmailAddresses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
