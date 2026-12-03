import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdatePartnerStatus = os.getActionUpdatePartnerStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdatePartnerStatus = os.postActionUpdatePartnerStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
