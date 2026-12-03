import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVerifiedEmailAddress = os.getActionDeleteVerifiedEmailAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteVerifiedEmailAddress = os.postActionDeleteVerifiedEmailAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
