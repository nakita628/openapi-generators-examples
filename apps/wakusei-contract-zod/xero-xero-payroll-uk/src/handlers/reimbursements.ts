import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReimbursements = os.getReimbursements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReimbursements = os.postReimbursements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReimbursementsReimbursementID = os.getReimbursementsReimbursementID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
