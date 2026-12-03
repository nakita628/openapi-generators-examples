import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRejectDataShare = os.getActionRejectDataShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRejectDataShare = os.postActionRejectDataShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
