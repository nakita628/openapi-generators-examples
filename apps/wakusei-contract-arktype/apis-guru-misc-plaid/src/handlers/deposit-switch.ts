import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDepositSwitchAltCreate = os.postDepositSwitchAltCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDepositSwitchCreate = os.postDepositSwitchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDepositSwitchGet = os.postDepositSwitchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDepositSwitchTokenCreate = os.postDepositSwitchTokenCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
