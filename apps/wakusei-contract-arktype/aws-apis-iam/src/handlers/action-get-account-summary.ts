import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetAccountSummary = os.getActionGetAccountSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetAccountSummary = os.postActionGetAccountSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
