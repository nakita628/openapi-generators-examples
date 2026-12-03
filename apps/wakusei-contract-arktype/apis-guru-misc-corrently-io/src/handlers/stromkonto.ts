import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStromkontoBalances = os.getStromkontoBalances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStromkontoChoices = os.getStromkontoChoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStromkontoLogin = os.postStromkontoLogin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStromkontoPrepareTransaction = os.postStromkontoPrepareTransaction.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStromkontoRegister = os.postStromkontoRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
