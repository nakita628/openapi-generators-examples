import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSuperfunds = os.getSuperfunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuperfunds = os.postSuperfunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSuperfundsSuperFundID = os.getSuperfundsSuperFundID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSuperfundsSuperFundID = os.postSuperfundsSuperFundID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
