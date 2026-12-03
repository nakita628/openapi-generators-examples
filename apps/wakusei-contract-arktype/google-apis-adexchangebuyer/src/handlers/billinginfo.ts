import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBillinginfo = os.getBillinginfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillinginfoAccountId = os.getBillinginfoAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBillinginfoAccountIdBillingId = os.getBillinginfoAccountIdBillingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBillinginfoAccountIdBillingId = os.putBillinginfoAccountIdBillingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBillinginfoAccountIdBillingId = os.patchBillinginfoAccountIdBillingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
