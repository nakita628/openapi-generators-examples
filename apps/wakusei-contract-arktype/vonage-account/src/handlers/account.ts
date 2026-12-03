import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountGetBalance = os.getAccountGetBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountRegisterSender = os.postAccountRegisterSender.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAccountSettings = os.postAccountSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccountTopUp = os.postAccountTopUp.handler(async ({ input }) => { throw new Error('Not implemented') })
